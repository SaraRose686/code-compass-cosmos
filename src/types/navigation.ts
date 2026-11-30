// src/data/navigation.ts
import type { Tone } from '../components/ui';

export type RouteId =
  | 'home'
  | 'code'
  | 'cosmos'
  | 'constellations'
  | 'compass'
  | 'contact'
  | 'style-guide';

export interface NavItem {
  id: RouteId;
  code: string;
  label: string;
  path: string;
  tone: Tone;
}

export const PRIMARY_NAV_ITEMS: NavItem[] = [
  { id: 'home', code: '01', label: 'Core', path: '/', tone: 'starlight' },
  { id: 'code', code: '02', label: 'Code', path: '/code', tone: 'aurora' },
  { id: 'compass', code: '03', label: 'Compass', path: '/compass', tone: 'aurora' },
  { id: 'cosmos', code: '04', label: 'Cosmos', path: '/cosmos', tone: 'nebula' },
  {
    id: 'constellations',
    code: '05',
    label: 'Constellations',
    path: '/constellations',
    tone: 'celestial',
  },
  { id: 'contact', code: '06', label: 'Comms', path: '/contact', tone: 'nebula' },
];
