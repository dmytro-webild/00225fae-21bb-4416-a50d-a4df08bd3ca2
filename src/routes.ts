export interface Route {
  path: string;
  label: string;
  pageFile: string;
}

export const routes: Route[] = [
  { path: '/', label: 'Signature Journeys', pageFile: 'HomePage' },
  { path: '/privacy-policy', label: 'Privacy Policy', pageFile: 'PrivacyPolicyPage' },
];
