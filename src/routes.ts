export const routePaths = {
  catalog: '', login: 'login', register: 'register', verify: 'verify-email',
  forgot: 'forgot-password', reset: 'reset-password', analytics: 'analytics',
  sources: 'sources', reviews: 'reviews',
} as const;
export type View = keyof typeof routePaths;
export const routeTitles: Record<View, string> = {
  catalog: 'Каталог UX', login: 'Вход', register: 'Регистрация',
  verify: 'Подтверждение почты', forgot: 'Восстановление доступа',
  reset: 'Новый пароль', analytics: 'Аналитика', sources: 'Площадки', reviews: 'Отзывы',
};
export function viewPath(view: View, base: string): string {
  return `${base}${routePaths[view]}`;
}
export function readView(pathname: string, hash: string, base: string): View {
  // Keep old shared hash links useful while using real paths for new navigation.
  const legacy = hash.slice(1);
  if (Object.hasOwn(routePaths, legacy)) return legacy as View;
  const path = pathname.startsWith(base) ? pathname.slice(base.length) : '';
  const clean = path.replace(/\/+$/, '');
  return (Object.entries(routePaths).find(([, route]) => route === clean)?.[0] ?? 'catalog') as View;
}
