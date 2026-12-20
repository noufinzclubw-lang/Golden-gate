import Legal from '@/components/Legal';
import { meta } from '@/lib/seo';
export const metadata = meta({ title: 'Cookie Policy', description: 'How Golden Gate Facilities Management Services uses cookies and similar technologies on this website.', path: '/cookie-policy' });
export default () => <Legal title="Cookie Policy" path="/cookie-policy" sections={[
  ['What are cookies?', 'Cookies are small text files stored on your device that help websites work and measure performance.'],
  ['Essential cookies', 'Required for core functions such as remembering your cookie choice and spam protection on forms.'],
  ['Analytics & marketing cookies', 'With your consent we use Google Analytics 4 and Meta Pixel to understand site usage and measure enquiries. These are disabled until you accept.'],
  ['Managing cookies', 'You can change your choice by clearing site data in your browser, which will show the cookie banner again, or block cookies in your browser settings.'],
]} />;
