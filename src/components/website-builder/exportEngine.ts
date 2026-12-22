import JSZip from 'jszip';
import type { WbExportFormat, WebsiteProject } from '../../types/websiteBuilder';
import {
  escapeHtml,
  generateRobotsTxt,
  generateScriptJs,
  generateSitemapXml,
  generateStylesCss,
  renderMembershipPageHtml,
  renderPageHtml,
} from './siteRenderer';

function triggerDownload(blob: Blob, fileName: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}

function slugifyFile(name: string): string {
  return (name || 'website')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60) || 'website';
}

function decodeDataUrl(dataUrl: string): { ext: string; bytes: Uint8Array } | null {
  const m = /^data:(image\/(?:png|jpeg|webp));base64,([A-Za-z0-9+/=]+)$/.exec(dataUrl);
  if (!m) return null;
  const mime = m[1];
  const ext = mime === 'image/png' ? 'png' : mime === 'image/webp' ? 'webp' : 'jpg';
  const binary = atob(m[2]);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return { ext, bytes };
}

function buildHtaccess(): string {
  return `# Apache / Hostinger / cPanel starter config
RewriteEngine On
Options -Indexes

<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/css application/javascript application/xml image/svg+xml
</IfModule>

<IfModule mod_headers.c>
  Header set X-Content-Type-Options "nosniff"
  Header set Referrer-Policy "strict-origin-when-cross-origin"
</IfModule>
`;
}

function buildNginxConf(project: WebsiteProject): string {
  const domain = (project.business.domain || 'example.com').replace(/[^a-zA-Z0-9.-]/g, '');
  return `# Nginx example configuration
server {
  listen 80;
  server_name ${domain} www.${domain};
  root /var/www/${slugifyFile(project.business.businessName)};
  index index.html;

  add_header X-Content-Type-Options "nosniff" always;
  add_header Referrer-Policy "strict-origin-when-cross-origin" always;

  location / {
    try_files $uri $uri/ $uri.html =404;
  }
}
`;
}

function buildElementorPageJson(project: WebsiteProject, pageIndex: number) {
  const page = project.pages[pageIndex] || project.pages[0];
  const { design } = project;
  return {
    version: '0.4',
    title: page.title,
    type: 'page',
    content: page.sections.map((sec, sIdx) => ({
      id: `sec_${pageIndex}_${sIdx}`,
      elType: 'container',
      settings: {
        content_width: 'boxed',
        padding: { unit: 'px', top: '64', right: '24', bottom: '64', left: '24', isLinked: false },
        background_background: 'classic',
        background_color: sec.type === 'hero' || sec.type === 'cta' ? design.palette.secondary : sIdx % 2 === 1 ? '#FFFFFF' : design.palette.background,
      },
      elements: [
        {
          id: `hd_${pageIndex}_${sIdx}`,
          elType: 'widget',
          widgetType: 'heading',
          settings: {
            title: sec.heading,
            header_size: sec.type === 'hero' ? 'h1' : 'h2',
            title_color: sec.type === 'hero' || sec.type === 'cta' ? '#FFFFFF' : design.palette.primary,
          },
        },
        ...(sec.subheading
          ? [
              {
                id: `tx_${pageIndex}_${sIdx}`,
                elType: 'widget',
                widgetType: 'text-editor',
                settings: {
                  editor: `<p>${escapeHtml(sec.subheading)}</p>`,
                  text_color: sec.type === 'hero' || sec.type === 'cta' ? '#E2E8F0' : design.palette.text,
                },
              },
            ]
          : []),
        ...sec.items.map((item, iIdx) => ({
          id: `it_${pageIndex}_${sIdx}_${iIdx}`,
          elType: 'widget',
          widgetType: 'icon-box',
          settings: {
            title_text: item.title,
            description_text: item.description,
            primary_color: design.palette.accent,
          },
        })),
        ...(sec.ctaLabel
          ? [
              {
                id: `bt_${pageIndex}_${sIdx}`,
                elType: 'widget',
                widgetType: 'button',
                settings: {
                  text: sec.ctaLabel,
                  link: { url: sec.ctaHref || '#contact' },
                  background_color: design.palette.accent,
                  button_text_color: '#0B1426',
                },
              },
            ]
          : []),
      ],
    })),
    page_settings: {
      template: 'elementor_header_footer',
    },
  };
}

function buildWordPressTheme(zip: JSZip, project: WebsiteProject) {
  const themeSlug = slugifyFile(project.business.businessName);
  const root = zip.folder(themeSlug)!;
  const headerMeta = `/*
Theme Name: ${project.business.businessName} Custom Theme
Author: LocalBoost Website Builder
Description: Generated WordPress starter theme for ${project.business.businessName}.
Version: 1.0.0
Text Domain: ${themeSlug}
*/\n\n`;
  root.file('style.css', headerMeta + generateStylesCss(project));
  root.file('assets/script.js', generateScriptJs(project));

  root.file(
    'functions.php',
    `<?php
if (!defined('ABSPATH')) exit;

function ${themeSlug.replace(/-/g, '_')}_setup() {
  add_theme_support('title-tag');
  add_theme_support('post-thumbnails');
  register_nav_menus(array('primary' => __('Primary Menu', '${themeSlug}')));
}
add_action('after_setup_theme', '${themeSlug.replace(/-/g, '_')}_setup');

function ${themeSlug.replace(/-/g, '_')}_assets() {
  wp_enqueue_style('${themeSlug}-style', get_stylesheet_uri(), array(), '1.0.0');
  wp_enqueue_script('${themeSlug}-script', get_template_directory_uri() . '/assets/script.js', array(), '1.0.0', true);
}
add_action('wp_enqueue_scripts', '${themeSlug.replace(/-/g, '_')}_assets');
`
  );

  root.file(
    'header.php',
    `<!doctype html>
<html <?php language_attributes(); ?>>
<head>
  <meta charset="<?php bloginfo('charset'); ?>" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<header class="wb-header">
  <div class="wb-container wb-header-inner">
    <a class="wb-brand" href="<?php echo esc_url(home_url('/')); ?>">${escapeHtml(project.business.businessName)}</a>
    <nav class="wb-nav">
      <?php wp_nav_menu(array('theme_location' => 'primary', 'container' => false, 'fallback_cb' => false)); ?>
    </nav>
  </div>
</header>
`
  );

  root.file(
    'footer.php',
    `<footer class="wb-footer">
  <div class="wb-container">
    <div class="wb-footer-bottom">
      <span>© <?php echo date('Y'); ?> ${escapeHtml(project.business.businessName)}</span>
    </div>
  </div>
</footer>
<?php wp_footer(); ?>
</body>
</html>
`
  );

  const homePage = project.pages.find((p) => p.slug === 'index') || project.pages[0];
  const fullHomeHtml = renderPageHtml(project, homePage);
  const mainMatch = /<main>([\s\S]*?)<\/main>/i.exec(fullHomeHtml);
  const homeBody = mainMatch ? mainMatch[1] : '<section class="wb-section"><div class="wb-container"><h1>Welcome</h1></div></section>';

  root.file('front-page.php', `<?php get_header(); ?>\n<main>${homeBody}</main>\n<?php get_footer(); ?>\n`);
  root.file(
    'page.php',
    `<?php get_header(); ?>
<main class="wb-section">
  <div class="wb-container">
    <?php while (have_posts()) : the_post(); ?>
      <h1><?php the_title(); ?></h1>
      <div><?php the_content(); ?></div>
    <?php endwhile; ?>
  </div>
</main>
<?php get_footer(); ?>
`
  );
  root.file('index.php', `<?php get_template_part('front-page'); ?>\n`);
  root.file(
    'README-WORDPRESS.md',
    `# WordPress Theme Package — ${project.business.businessName}

1. In WordPress Admin, go to **Appearance → Themes → Add New → Upload Theme**.
2. Upload this ZIP file and click **Activate**.
3. Create pages for each section in your sitemap and assign a Primary Menu in **Appearance → Menus**.
4. Configure SMTP or a form plugin (e.g., WPForms/Fluent Forms) for live form email delivery.
5. Note: Membership accounts and live LLM chat require dedicated WordPress plugins or backend endpoints.
`
  );
}

export async function exportWebsitePackage(
  project: WebsiteProject,
  format: WbExportFormat,
  activePageSlug?: string
): Promise<{ fileName: string; summary: string }> {
  const baseSlug = slugifyFile(project.business.businessName);

  if (format === 'single-html') {
    const page = project.pages.find((p) => p.slug === activePageSlug) || project.pages[0];
    const html = renderPageHtml(project, page, { inlineAssets: true });
    const fileName = `${baseSlug}-${page.slug}.html`;
    triggerDownload(new Blob([html], { type: 'text/html;charset=utf-8' }), fileName);
    return { fileName, summary: `Standalone HTML page exported (${page.title}).` };
  }

  const zip = new JSZip();
  let logoRelativePath: string | undefined;

  if (project.logoDataUrl) {
    const decoded = decodeDataUrl(project.logoDataUrl);
    if (decoded) {
      logoRelativePath = `assets/logo.${decoded.ext}`;
      zip.file(logoRelativePath, decoded.bytes);
    }
  }

  if (format === 'assets-zip') {
    zip.file('sitemap.xml', generateSitemapXml(project));
    zip.file('robots.txt', generateRobotsTxt(project));
    zip.file('assets/styles.css', generateStylesCss(project));
    (project.galleryAssets || []).forEach((asset, idx) => {
      if (asset.dataUrl) {
        const decoded = decodeDataUrl(asset.dataUrl);
        if (decoded) zip.file(`assets/media-${idx + 1}.${decoded.ext}`, decoded.bytes);
      }
    });
    const blob = await zip.generateAsync({ type: 'blob' });
    const fileName = `${baseSlug}-assets.zip`;
    triggerDownload(blob, fileName);
    return { fileName, summary: 'Brand assets, CSS, sitemap.xml, and robots.txt exported.' };
  }

  if (format === 'elementor-zip') {
    project.pages.forEach((p, idx) => {
      zip.file(`elementor-${p.slug}.json`, JSON.stringify(buildElementorPageJson(project, idx), null, 2));
    });
    zip.file(
      'README-ELEMENTOR.md',
      `# Elementor JSON Templates — ${project.business.businessName}

These files use the authentic **Elementor v0.4 JSON template schema** (separate from static HTML).

How to import:
1. Open WordPress Admin → **Templates → Saved Templates → Import Templates**.
2. Upload any \`elementor-*.json\` file.
3. Insert it onto a WordPress page inside the Elementor Editor (Container / Flexbox enabled).
4. Review colors, typography, images, and contact form widgets (Elementor Pro Form or WPForms recommended for email delivery).
`
    );
    const blob = await zip.generateAsync({ type: 'blob' });
    const fileName = `${baseSlug}-elementor-templates.zip`;
    triggerDownload(blob, fileName);
    return { fileName, summary: `${project.pages.length} Elementor v0.4 JSON template(s) exported.` };
  }

  if (format === 'wordpress-zip') {
    buildWordPressTheme(zip, project);
    const blob = await zip.generateAsync({ type: 'blob' });
    const fileName = `${baseSlug}-wp-theme.zip`;
    triggerDownload(blob, fileName);
    return { fileName, summary: 'Installable WordPress starter theme ZIP exported.' };
  }

  // static-zip or source-zip
  zip.file('assets/styles.css', generateStylesCss(project));
  zip.file('assets/script.js', generateScriptJs(project));
  zip.file('sitemap.xml', generateSitemapXml(project));
  zip.file('robots.txt', generateRobotsTxt(project));

  project.pages.forEach((p) => {
    zip.file(`${p.slug}.html`, renderPageHtml(project, p, { logoRelativePath }));
  });
  if (project.features.membership.enabled) {
    zip.file('account.html', renderMembershipPageHtml(project));
  }

  if (format === 'source-zip') {
    const manifest = { ...project, logoDataUrl: undefined, galleryAssets: undefined };
    zip.file('project-manifest.json', JSON.stringify(manifest, null, 2));
    const blob = await zip.generateAsync({ type: 'blob' });
    const fileName = `${baseSlug}-source.zip`;
    triggerDownload(blob, fileName);
    return { fileName, summary: 'Full modular source code + project-manifest.json exported.' };
  }

  zip.file('.htaccess', buildHtaccess());
  zip.file('nginx.conf.example', buildNginxConf(project));
  zip.file(
    'README-DEPLOY.md',
    `# Deployment Guide — ${project.business.businessName}

## Upload to Hostinger / cPanel / Apache
1. Extract this ZIP archive.
2. Upload all files inside \`public_html/\` (including \`.htaccess\`, \`sitemap.xml\`, \`robots.txt\`, and \`assets/\`).
3. Ensure SSL (HTTPS) is active on your domain (${project.business.domain || 'yourdomain.com'}).
4. Submit \`https://${project.business.domain || 'yourdomain.com'}/sitemap.xml\` to Google Search Console.

## Nginx
See \`nginx.conf.example\` for a starter server block.

## Honest Integration Notes
- Contact / Quote form: submits live ONLY when a CRM/webhook endpoint is configured in \`assets/script.js\`.
- AI Chatbot widget: answers from the embedded FAQ knowledge base with phone/WhatsApp handoff; live LLM responses require a server endpoint.
- Membership page (\`account.html\`): UI template only until connected to an authentication backend.
`
  );

  const blob = await zip.generateAsync({ type: 'blob' });
  const fileName = `${baseSlug}-complete-website.zip`;
  triggerDownload(blob, fileName);
  return { fileName, summary: 'Complete static HTML5/CSS/JS website ZIP with Hostinger/Apache/Nginx configs exported.' };
}
