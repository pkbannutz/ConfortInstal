import type { Metadata } from 'next';
import SiteV2 from './SiteV2';
import './v2.css';

export const metadata: Metadata = {
  title: 'Confort Instal: instalator în Iași, urgențe 24/7',
  description:
    'Instalator sanitar și termic în Iași. Urgențe rezolvate în maximum 2 ore, garanție pe toate lucrările. Scrie-i lui Daniel pe WhatsApp: +40 752 399 616.',
};

export default function V2Page() {
  return <SiteV2 />;
}
