import Legal from '@/components/Legal';
import { meta } from '@/lib/seo';
export const metadata = meta({ title: 'Terms & Conditions', description: 'Terms and conditions for using the Golden Gate Facilities Management Services website.', path: '/terms' });
export default () => <Legal title="Terms & Conditions" path="/terms" sections={[
  ['Use of this website', 'By using this website you agree to these terms. Content is provided for general information and does not constitute a binding offer of services or employment.'],
  ['Services', 'All services are provided under a separate written agreement that sets out scope, pricing and service levels.'],
  ['Job listings', 'Job openings are subject to employer requirements and availability. Golden Gate does not charge candidates any fee; any request for payment in our name is fraudulent.'],
  ['Intellectual property', 'The Golden Gate name, logo and website content are our property and may not be reused without permission.'],
  ['Liability', 'We take care to keep information accurate but accept no liability for decisions made solely on website content.'],
  ['Governing law', 'These terms are governed by the laws of the Emirate of Dubai and the federal laws of the UAE. The courts of Dubai have exclusive jurisdiction.'],
]} />;
