import { site } from '../config/site';
import { isSet, type SoundName } from '../config/types';
import { load, save } from './storage';
import { createStore } from './store';

const clamp = (v: number) => (Number.isFinite(v) ? Math.min(1, Math.max(0, v)) : 0.5);

const enabled = createStore(load('sacoop.sound') !== '0');
const volume = createStore(clamp(Number(load('sacoop.volume') ?? '0.5')));

let unlocked = false;
let last = { name: '', at: 0 };
const pools = new Map<SoundName, { list: HTMLAudioElement[]; next: number }>();

const sourceOf = (file: string): Promise<string> =>
  location.protocol.startsWith('http')
    ? fetch(file)
        .then((r) => (r.ok ? r.blob() : Promise.reject(new Error(String(r.status)))))
        .then((blob) => URL.createObjectURL(blob))
        .catch(() => file)
    : Promise.resolve(file);

for (const name of Object.keys(site.sounds) as SoundName[]) {
  const file = site.sounds[name];
  if (isSet(file)) sourceOf(file).then((src) => pools.set(name, { list: Array.from({ length: 3 }, () => new Audio(src)), next: 0 }));
}

export function unlock() {
  unlocked = true;
}

export function play(name: SoundName) {
  if (!unlocked || !enabled.get()) return;
  const now = performance.now();
  if (name === last.name && now - last.at < 40) return;
  last = { name, at: now };
  const pool = pools.get(name);
  if (!pool) return;
  const audio = pool.list[pool.next];
  pool.next = (pool.next + 1) % pool.list.length;
  audio.volume = volume.get();
  audio.currentTime = 0;
  audio.play().catch(() => undefined);
}

export function setEnabled(on: boolean) {
  save('sacoop.sound', on ? '1' : '0');
  enabled.set(on);
}

export function setVolume(v: number) {
  const next = clamp(v);
  save('sacoop.volume', String(next));
  volume.set(next);
}

export function useSound() {
  return { enabled: enabled.useValue(), volume: volume.useValue() };
}
