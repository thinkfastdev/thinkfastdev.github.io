import { site } from '../config/site';
import { isSet, type SoundName } from '../config/types';
import { load, save } from './storage';
import { createStore } from './store';

const clamp = (v: number, fallback = 0.5) => (Number.isFinite(v) ? Math.min(1, Math.max(0, v)) : fallback);

const enabled = createStore(load('thinkfast.sound') !== '0');
const volume = createStore(clamp(Number(load('thinkfast.volume') ?? '0.5'), 0.5));

const musicEnabled = createStore(load('thinkfast.music') !== '0');
const musicVolume = createStore(clamp(Number(load('thinkfast.musicVolume') ?? '0.375'), 0.375));

let unlocked = false;
let last = { name: '', at: 0 };
const pools = new Map<SoundName, { list: HTMLAudioElement[]; next: number }>();
let bgm: HTMLAudioElement | null = null;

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

function ensureBgm(): HTMLAudioElement | null {
  if (!isSet(site.music)) return null;
  if (!bgm) {
    bgm = new Audio(site.music);
    bgm.loop = true;
    bgm.preload = 'auto';
    bgm.volume = musicVolume.get();
  }
  return bgm;
}

function syncBgmPlayback() {
  const audio = ensureBgm();
  if (!audio) return;
  audio.volume = musicVolume.get();
  if (unlocked && musicEnabled.get() && musicVolume.get() > 0) {
    if (audio.paused) {
      audio.play().catch(() => undefined);
    }
  } else if (!audio.paused) {
    audio.pause();
  }
}

export function unlock() {
  unlocked = true;
  syncBgmPlayback();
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
  save('thinkfast.sound', on ? '1' : '0');
  enabled.set(on);
}

export function setVolume(v: number) {
  const next = clamp(v, 0.5);
  save('thinkfast.volume', String(next));
  volume.set(next);
}

export function setMusicEnabled(on: boolean) {
  save('thinkfast.music', on ? '1' : '0');
  musicEnabled.set(on);
  syncBgmPlayback();
}

export function setMusicVolume(v: number) {
  const next = clamp(v, 0.375);
  save('thinkfast.musicVolume', String(next));
  musicVolume.set(next);
  syncBgmPlayback();
}

export function useSound() {
  return { enabled: enabled.useValue(), volume: volume.useValue() };
}

export function useMusic() {
  return { enabled: musicEnabled.useValue(), volume: musicVolume.useValue() };
}
