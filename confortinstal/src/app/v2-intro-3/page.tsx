import SiteV2 from '../v2/SiteV2';
import '../v2/v2.css';

export { metadata } from '../v2/page';

export default function Page() {
  return <SiteV2 intro={3} />;
}
