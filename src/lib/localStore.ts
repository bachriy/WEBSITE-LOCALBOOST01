// Local reactive document store (replaces Firebase Firestore with zero external dependencies).
// Data is persisted in browser localStorage and synced across tabs and components via events.

const STORE_PREFIX = 'lb_store_v1:';
const INDEX_KEY = 'lb_store_v1:__index__';

export interface Firestore {
  readonly __kind: 'localStore';
}

export const db: Firestore = { __kind: 'localStore' };

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export function sanitizeId(raw: string): string {
  return raw.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 128) || `id_${Date.now()}`;
}

export function clampText(raw: string, maxLen: number): string {
  return raw.trim().slice(0, maxLen);
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null,
): never {
  const message = error instanceof Error ? error.message : String(error);
  console.error('LocalStore Error:', operationType, path, message);
  throw new Error(message);
}

export class Timestamp {
  readonly seconds: number;
  readonly nanoseconds: number;

  constructor(seconds: number, nanoseconds = 0) {
    this.seconds = seconds;
    this.nanoseconds = nanoseconds;
  }

  static now(): Timestamp {
    const ms = Date.now();
    return new Timestamp(Math.floor(ms / 1000), (ms % 1000) * 1_000_000);
  }

  static fromMillis(ms: number): Timestamp {
    return new Timestamp(Math.floor(ms / 1000), (ms % 1000) * 1_000_000);
  }

  toMillis(): number {
    return this.seconds * 1000 + Math.floor(this.nanoseconds / 1_000_000);
  }

  toDate(): Date {
    return new Date(this.toMillis());
  }

  toJSON(): { __lbType: 'timestamp'; seconds: number; nanoseconds: number } {
    return {
      __lbType: 'timestamp',
      seconds: this.seconds,
      nanoseconds: this.nanoseconds,
    };
  }
}

interface FieldSentinel {
  __lbOp: 'serverTimestamp' | 'increment' | 'deleteField';
  delta?: number;
}

function isSentinel(v: unknown): v is FieldSentinel {
  return typeof v === 'object' && v !== null && '__lbOp' in v;
}

export function serverTimestamp(): unknown {
  return { __lbOp: 'serverTimestamp' } satisfies FieldSentinel;
}

export function increment(delta: number): unknown {
  return { __lbOp: 'increment', delta } satisfies FieldSentinel;
}

export function deleteField(): unknown {
  return { __lbOp: 'deleteField' } satisfies FieldSentinel;
}

export type DocumentData = Record<string, any>;

export interface DocumentReference<T = DocumentData> {
  readonly __kind: 'doc';
  readonly path: string;
  readonly id: string;
  readonly parentPath: string;
  readonly _type?: T;
}

export interface CollectionReference<T = DocumentData> {
  readonly __kind: 'collection';
  readonly path: string;
  readonly id: string;
  readonly _type?: T;
}

type WhereOp = '==' | '!=' | '<' | '<=' | '>' | '>=' | 'in' | 'array-contains';

interface WhereConstraint {
  readonly __kind: 'where';
  readonly field: string;
  readonly op: WhereOp;
  readonly value: unknown;
}

interface LimitConstraint {
  readonly __kind: 'limit';
  readonly count: number;
}

export type QueryConstraint = WhereConstraint | LimitConstraint;

export interface Query<T = DocumentData> {
  readonly __kind: 'query';
  readonly path: string;
  readonly constraints: QueryConstraint[];
  readonly _type?: T;
}

export interface DocumentSnapshot<T = DocumentData> {
  readonly id: string;
  readonly ref: DocumentReference<T>;
  exists(): this is QueryDocumentSnapshot<T>;
  data(): T | undefined;
}

export interface QueryDocumentSnapshot<T = DocumentData> extends DocumentSnapshot<T> {
  exists(): this is QueryDocumentSnapshot<T>;
  data(): T;
}

export interface QuerySnapshot<T = DocumentData> {
  readonly docs: QueryDocumentSnapshot<T>[];
  readonly size: number;
  readonly empty: boolean;
  forEach: (callback: (doc: QueryDocumentSnapshot<T>) => void) => void;
}

function joinPath(base: string, segments: string[]): string {
  return [base, ...segments]
    .join('/')
    .split('/')
    .map((s) => s.trim())
    .filter(Boolean)
    .join('/');
}

function parentOf(p: string): string {
  const parts = p.split('/');
  parts.pop();
  return parts.join('/');
}

function idOf(p: string): string {
  const parts = p.split('/');
  return parts[parts.length - 1] || '';
}

function randomId(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let out = '';
  const bytes = new Uint8Array(20);
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    crypto.getRandomValues(bytes);
    for (let i = 0; i < bytes.length; i += 1) {
      out += chars[bytes[i] % chars.length];
    }
  } else {
    for (let i = 0; i < 20; i += 1) {
      out += chars[Math.floor(Math.random() * chars.length)];
    }
  }
  return out;
}

export function doc(
  parent: Firestore | CollectionReference<unknown> | DocumentReference<unknown>,
  ...pathSegments: string[]
): DocumentReference {
  if ('__kind' in parent && parent.__kind === 'collection' && pathSegments.length === 0) {
    const newId = randomId();
    const p = joinPath(parent.path, [newId]);
    return { __kind: 'doc', path: p, id: newId, parentPath: parent.path };
  }
  const base = parent.__kind === 'localStore' ? '' : parent.path;
  const full = joinPath(base, pathSegments);
  return { __kind: 'doc', path: full, id: idOf(full), parentPath: parentOf(full) };
}

export function collection(
  parent: Firestore | DocumentReference<unknown> | CollectionReference<unknown>,
  ...pathSegments: string[]
): CollectionReference {
  const base = parent.__kind === 'localStore' ? '' : parent.path;
  const full = joinPath(base, pathSegments);
  return { __kind: 'collection', path: full, id: idOf(full) };
}

export function where(field: string, op: WhereOp, value: unknown): WhereConstraint {
  return { __kind: 'where', field, op, value };
}

export function limit(count: number): LimitConstraint {
  return { __kind: 'limit', count };
}

export function query<T = DocumentData>(
  colRef: CollectionReference<T>,
  ...constraints: QueryConstraint[]
): Query<T> {
  return { __kind: 'query', path: colRef.path, constraints };
}

function hydrateValue(val: unknown): unknown {
  if (val === null || val === undefined) return val;
  if (Array.isArray(val)) return val.map(hydrateValue);
  if (typeof val === 'object') {
    const obj = val as Record<string, unknown>;
    if (obj.__lbType === 'timestamp' && typeof obj.seconds === 'number') {
      return new Timestamp(obj.seconds, typeof obj.nanoseconds === 'number' ? obj.nanoseconds : 0);
    }
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(obj)) {
      out[k] = hydrateValue(v);
    }
    return out;
  }
  return val;
}

function resolveForWrite(val: unknown, existing: unknown): unknown {
  if (isSentinel(val)) {
    if (val.__lbOp === 'serverTimestamp') return Timestamp.now().toJSON();
    if (val.__lbOp === 'increment') {
      const cur = typeof existing === 'number' && Number.isFinite(existing) ? existing : 0;
      return cur + (val.delta ?? 0);
    }
    return undefined;
  }
  if (val instanceof Timestamp) return val.toJSON();
  if (val instanceof Date) return Timestamp.fromMillis(val.getTime()).toJSON();
  if (Array.isArray(val)) return val.map((item) => resolveForWrite(item, undefined));
  if (typeof val === 'object' && val !== null) {
    const out: Record<string, unknown> = {};
    const prevObj =
      typeof existing === 'object' && existing !== null
        ? (existing as Record<string, unknown>)
        : {};
    for (const [k, v] of Object.entries(val as Record<string, unknown>)) {
      if (isSentinel(v) && v.__lbOp === 'deleteField') continue;
      if (v === undefined) continue;
      out[k] = resolveForWrite(v, prevObj[k]);
    }
    return out;
  }
  return val;
}

function applyDotPath(target: Record<string, unknown>, fieldPath: string, value: unknown) {
  const parts = fieldPath.split('.');
  let cur: Record<string, unknown> = target;
  for (let i = 0; i < parts.length - 1; i += 1) {
    const key = parts[i];
    if (typeof cur[key] !== 'object' || cur[key] === null || Array.isArray(cur[key])) {
      cur[key] = {};
    }
    cur = cur[key] as Record<string, unknown>;
  }
  const leaf = parts[parts.length - 1];
  if (isSentinel(value) && value.__lbOp === 'deleteField') {
    delete cur[leaf];
  } else {
    cur[leaf] = resolveForWrite(value, cur[leaf]);
  }
}

function readIndex(): string[] {
  try {
    const raw = localStorage.getItem(INDEX_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((s): s is string => typeof s === 'string') : [];
  } catch {
    return [];
  }
}

function writeIndex(paths: Set<string>) {
  try {
    localStorage.setItem(INDEX_KEY, JSON.stringify(Array.from(paths)));
  } catch {
    // ignore quota errors
  }
}

function readRawDoc(docPath: string): Record<string, unknown> | null {
  try {
    const raw = localStorage.getItem(`${STORE_PREFIX}${docPath}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}

function writeRawDoc(docPath: string, data: Record<string, unknown>) {
  try {
    localStorage.setItem(`${STORE_PREFIX}${docPath}`, JSON.stringify(data));
    const idx = new Set(readIndex());
    idx.add(docPath);
    writeIndex(idx);
  } catch {
    // ignore storage quota errors gracefully
  }
}

function removeRawDoc(docPath: string) {
  try {
    localStorage.removeItem(`${STORE_PREFIX}${docPath}`);
    const idx = new Set(readIndex());
    idx.delete(docPath);
    writeIndex(idx);
  } catch {
    // ignore
  }
}

type Listener = () => void;
const listeners = new Set<Listener>();

function notifyListeners() {
  listeners.forEach((fn) => {
    try {
      fn();
    } catch {
      // ignore subscriber errors
    }
  });
}

if (typeof window !== 'undefined') {
  window.addEventListener('storage', (ev) => {
    if (!ev.key || ev.key.startsWith(STORE_PREFIX)) {
      notifyListeners();
    }
  });
}

function getFieldValue(obj: Record<string, unknown>, fieldPath: string): unknown {
  return fieldPath.split('.').reduce<unknown>((acc, key) => {
    if (acc && typeof acc === 'object') {
      return (acc as Record<string, unknown>)[key];
    }
    return undefined;
  }, obj);
}

function comparable(v: unknown): string | number | boolean | null {
  if (v instanceof Timestamp) return v.toMillis();
  if (typeof v === 'object' && v !== null && '__lbType' in v) {
    const ts = v as { seconds?: number; nanoseconds?: number };
    if (typeof ts.seconds === 'number') {
      return ts.seconds * 1000 + Math.floor((ts.nanoseconds ?? 0) / 1_000_000);
    }
  }
  if (typeof v === 'string' || typeof v === 'number' || typeof v === 'boolean') return v;
  return null;
}

function matchesWhere(data: Record<string, unknown>, c: WhereConstraint): boolean {
  const actual = getFieldValue(data, c.field);
  const lhs = comparable(actual);
  const rhs = comparable(c.value);

  switch (c.op) {
    case '==':
      return lhs === rhs;
    case '!=':
      return lhs !== rhs;
    case '<':
      return lhs !== null && rhs !== null && lhs < rhs;
    case '<=':
      return lhs !== null && rhs !== null && lhs <= rhs;
    case '>':
      return lhs !== null && rhs !== null && lhs > rhs;
    case '>=':
      return lhs !== null && rhs !== null && lhs >= rhs;
    case 'in':
      return Array.isArray(c.value) && c.value.map(comparable).includes(lhs);
    case 'array-contains':
      return Array.isArray(actual) && actual.includes(c.value);
    default:
      return true;
  }
}

function buildDocSnapshot<T = DocumentData>(ref: DocumentReference<T>): DocumentSnapshot<T> {
  const raw = readRawDoc(ref.path);
  const hydrated = raw ? (hydrateValue(raw) as T) : undefined;
  return {
    id: ref.id,
    ref,
    exists(): this is QueryDocumentSnapshot<T> {
      return raw !== null;
    },
    data: () => hydrated,
  };
}

function buildQuerySnapshot<T = DocumentData>(
  target: CollectionReference<T> | Query<T>,
): QuerySnapshot<T> {
  const colPath = target.path;
  const constraints = target.__kind === 'query' ? target.constraints : [];
  const allPaths = readIndex();

  const matches: QueryDocumentSnapshot<T>[] = [];
  for (const p of allPaths) {
    if (parentOf(p) !== colPath) continue;
    const raw = readRawDoc(p);
    if (!raw) continue;
    const ok = constraints.every((c) => (c.__kind === 'where' ? matchesWhere(raw, c) : true));
    if (!ok) continue;
    const hydrated = hydrateValue(raw) as T;
    const ref: DocumentReference<T> = { __kind: 'doc', path: p, id: idOf(p), parentPath: colPath };
    matches.push({
      id: ref.id,
      ref,
      exists(): this is QueryDocumentSnapshot<T> {
        return true;
      },
      data: () => hydrated,
    });
  }

  const limitConstraint = constraints.find((c): c is LimitConstraint => c.__kind === 'limit');
  const limited = limitConstraint ? matches.slice(0, Math.max(0, limitConstraint.count)) : matches;

  return {
    docs: limited,
    size: limited.length,
    empty: limited.length === 0,
    forEach: (cb) => limited.forEach(cb),
  };
}

export async function getDoc<T = DocumentData>(
  ref: DocumentReference<T>,
): Promise<DocumentSnapshot<T>> {
  return buildDocSnapshot(ref);
}

export async function getDocs<T = DocumentData>(
  target: CollectionReference<T> | Query<T>,
): Promise<QuerySnapshot<T>> {
  return buildQuerySnapshot(target);
}

export async function setDoc<T = DocumentData>(
  ref: DocumentReference<T>,
  data: DocumentData,
  options?: { merge?: boolean },
): Promise<void> {
  const existing = options?.merge ? readRawDoc(ref.path) || {} : {};
  const next: Record<string, unknown> = options?.merge ? { ...existing } : {};

  for (const [k, v] of Object.entries(data)) {
    if (isSentinel(v) && v.__lbOp === 'deleteField') {
      delete next[k];
    } else if (v !== undefined) {
      next[k] = resolveForWrite(v, existing[k]);
    }
  }
  writeRawDoc(ref.path, next);
  notifyListeners();
}

export async function addDoc<T = DocumentData>(
  colRef: CollectionReference<T>,
  data: DocumentData,
): Promise<DocumentReference<T>> {
  const ref = doc(colRef) as DocumentReference<T>;
  await setDoc(ref, data);
  return ref;
}

export async function updateDoc<T = DocumentData>(
  ref: DocumentReference<T>,
  data: DocumentData,
): Promise<void> {
  const existing = readRawDoc(ref.path);
  if (!existing) {
    throw new Error(`Document not found: ${ref.path}`);
  }
  const next: Record<string, unknown> = JSON.parse(JSON.stringify(existing));
  for (const [k, v] of Object.entries(data)) {
    if (v === undefined) continue;
    if (k.includes('.')) {
      applyDotPath(next, k, v);
    } else if (isSentinel(v) && v.__lbOp === 'deleteField') {
      delete next[k];
    } else {
      next[k] = resolveForWrite(v, next[k]);
    }
  }
  writeRawDoc(ref.path, next);
  notifyListeners();
}

export async function deleteDoc<T = DocumentData>(
  ref: DocumentReference<T>,
): Promise<void> {
  removeRawDoc(ref.path);
  notifyListeners();
}

export function onSnapshot<T = DocumentData>(
  target: DocumentReference<T>,
  onNext: (snap: DocumentSnapshot<T>) => void,
  onError?: (err: Error) => void,
): () => void;
export function onSnapshot<T = DocumentData>(
  target: CollectionReference<T> | Query<T>,
  onNext: (snap: QuerySnapshot<T>) => void,
  onError?: (err: Error) => void,
): () => void;
export function onSnapshot<T = DocumentData>(
  target: DocumentReference<T> | CollectionReference<T> | Query<T>,
  onNext: ((snap: DocumentSnapshot<T>) => void) | ((snap: QuerySnapshot<T>) => void),
  onError?: (err: Error) => void,
): () => void {
  const emit = () => {
    try {
      if (target.__kind === 'doc') {
        (onNext as (snap: DocumentSnapshot<T>) => void)(buildDocSnapshot(target));
      } else {
        (onNext as (snap: QuerySnapshot<T>) => void)(buildQuerySnapshot(target));
      }
    } catch (err) {
      onError?.(err instanceof Error ? err : new Error(String(err)));
    }
  };

  listeners.add(emit);
  const timer = window.setTimeout(emit, 0);

  return () => {
    window.clearTimeout(timer);
    listeners.delete(emit);
  };
}
