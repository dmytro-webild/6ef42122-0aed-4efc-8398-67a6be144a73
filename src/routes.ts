export interface Route {
  path: string;
  label: string;
  pageFile: string;
}

export const routes: Route[] = [
  { path: '/', label: 'Home', pageFile: 'HomePage' },
  { path: '/maspalomas', label: 'Maspalomas', pageFile: 'HomePage' },
  { path: '/las-palmas', label: 'Las Palmas', pageFile: 'HomePage' },
  { path: '/telde', label: 'Telde', pageFile: 'HomePage' },
  { path: '/mogan', label: 'Mogán', pageFile: 'HomePage' },
  { path: '/arucas', label: 'Arucas', pageFile: 'HomePage' },
];
