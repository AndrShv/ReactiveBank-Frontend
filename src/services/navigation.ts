import { Href, router } from 'expo-router';

export function pushRoute(path: string) {
  router.push(path as Href);
}

export function replaceRoute(path: string) {
  router.replace(path as Href);
}
