import Legal from '@/components/Legal';
import { meta } from '@/lib/seo';
export const metadata = meta({ title: 'Privacy Policy', description: 'How Golden Gate Facilities Management Services collects, uses and protects personal data, including candidate CVs and enquiry details.', path: '/privacy-policy' });
export default () => <Legal title="Privacy Policy" path="/privacy-policy" sections={[
  ['Who we are', 'Golden Gate Facilities Management Services is the controller of personal data collected through this website, in line with UAE Federal Decree-Law No. 45 of 2021 on the Protection of Personal Data and, where applicable, India\'s Digital Personal Data Protection Act 2023.'],
  ['Data we collect', 'Enquiry details (name, company, email, phone, service needs, message); candidate application data (contact details, location, job category, experience and CV); and technical data such as IP address, device and usage analytics where you consent to cookies.'],
  ['How we use it', 'To respond to enquiries, prepare proposals, assess candidates for job opportunities, share candidate profiles with prospective UAE employers (with your consent), meet legal obligations and improve our website.'],
  ['Retention', 'Enquiry data is kept for up to 3 years. Candidate CVs are kept for up to 2 years unless you ask us to delete them sooner.'],
  ['Sharing', 'We share data only with prospective employers, service providers (hosting, email, CRM) under contract, and authorities where required by law. We never sell personal data.'],
  ['Your rights', 'You may request access, correction, deletion or restriction of your data, and withdraw consent at any time by emailing us.'],
  ['Security', 'We use encryption in transit, access controls and reputable processors to protect your information.'],
]} />;
