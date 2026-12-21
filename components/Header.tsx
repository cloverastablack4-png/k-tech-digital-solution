import HeaderNav from './HeaderNav';
import { getSettings, waLink } from '@/lib/data';

export default async function Header() {
  return <HeaderNav wa={waLink(await getSettings())} />;
}
