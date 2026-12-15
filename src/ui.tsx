// The ONLY file that imports xtremisxUi/*. Everything else imports from './ui'.
// Each component is lazy-loaded from the deployed Xtremisx UI remote; props are typed loosely on purpose.
import { lazy, type ComponentType } from 'react';

type Loader = () => Promise<Record<string, unknown>>;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Any = any;

const remote = (load: Loader, name: string) =>
  lazy<ComponentType<Any>>(() => load().then((m) => ({ default: m[name] as ComponentType<Any> })));

export const ThemeProvider = remote(() => import('xtremisxUi/ThemeProvider'), 'ThemeProvider');
export const Navbar = remote(() => import('xtremisxUi/Navbar'), 'Navbar');
export const Button = remote(() => import('xtremisxUi/Button'), 'Button');
export const Card = remote(() => import('xtremisxUi/Card'), 'Card');
export const CardHeader = remote(() => import('xtremisxUi/Card'), 'CardHeader');
export const CardTitle = remote(() => import('xtremisxUi/Card'), 'CardTitle');
export const CardDescription = remote(() => import('xtremisxUi/Card'), 'CardDescription');
export const CardBody = remote(() => import('xtremisxUi/Card'), 'CardBody');
export const CardFooter = remote(() => import('xtremisxUi/Card'), 'CardFooter');
export const Badge = remote(() => import('xtremisxUi/Badge'), 'Badge');
export const Chip = remote(() => import('xtremisxUi/Chip'), 'Chip');
export const Avatar = remote(() => import('xtremisxUi/Avatar'), 'Avatar');
export const StatCard = remote(() => import('xtremisxUi/StatCard'), 'StatCard');
export const Timeline = remote(() => import('xtremisxUi/Timeline'), 'Timeline');
export const Divider = remote(() => import('xtremisxUi/Divider'), 'Divider');
export const Heading = remote(() => import('xtremisxUi/Typography'), 'Heading');
export const Text = remote(() => import('xtremisxUi/Typography'), 'Text');
export const Link = remote(() => import('xtremisxUi/Typography'), 'Link');
