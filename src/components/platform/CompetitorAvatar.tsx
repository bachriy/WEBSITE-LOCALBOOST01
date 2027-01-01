import { useState } from 'react';
import type { CompetitorProfile } from './localSeoIntelligenceData';

interface CompetitorAvatarProps {
  profile: Pick<CompetitorProfile, 'name' | 'photoUrl' | 'isYou'>;
  sizeClass?: string;
}

export function CompetitorAvatar({ profile, sizeClass = 'h-10 w-10 rounded-xl text-sm' }: CompetitorAvatarProps) {
  const [failed, setFailed] = useState(false);

  if (!profile.photoUrl || failed) {
    return (
      <span
        className={`${sizeClass} font-display font-extrabold flex items-center justify-center text-white shrink-0 ${
          profile.isYou ? 'bg-[#14213D]' : 'bg-[#0E7A6E]'
        }`}
      >
        {profile.name.charAt(0)}
      </span>
    );
  }

  return (
    <img
      src={profile.photoUrl}
      alt={profile.name}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`${sizeClass} object-cover shrink-0 border border-[#E5EAF1] dark:border-white/10`}
    />
  );
}
