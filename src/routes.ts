export interface Route {
  path: string;
  label: string;
  pageFile: string;
}

export const routes: Route[] = [
  { path: '/', label: 'Home', pageFile: 'HomePage' },
  { path: '/maspalomas', label: 'Maspalomas 24/7', pageFile: 'HomePage' },
  { path: '/las-palmas', label: 'Las Palmas 24/7', pageFile: 'HomePage' },
  { path: '/telde', label: 'Telde 24/7', pageFile: 'HomePage' },
  { path: '/mogan', label: 'Mogán 24/7', pageFile: 'HomePage' },
  { path: '/arucas', label: 'Arucas 24/7', pageFile: 'HomePage' },
];
