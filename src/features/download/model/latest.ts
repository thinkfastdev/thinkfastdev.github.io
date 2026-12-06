import type { Download, Release } from '@/shared/config';

export const useDownload = (item: Download): Download => item;

export const useRelease = (_id: Download['id']): Release | undefined => undefined;

export const useReleases = (_id: Download['id']): Release[] | undefined => undefined;
