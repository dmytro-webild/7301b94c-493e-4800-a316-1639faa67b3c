export interface Route {
  path: string;
  label: string;
  pageFile: string;
}

export const routes: Route[] = [
  { path: '/', label: 'Home', pageFile: 'HomePage' },
  { path: '/about', label: 'About', pageFile: 'AboutPage' },
  { path: '/services', label: 'Services', pageFile: 'ServicesPage' },
  { path: '/services/:slug', label: 'Service Detail', pageFile: 'ServiceDetailPage' },
  { path: '/portfolio', label: 'Portfolio', pageFile: 'PortfolioPage' },
  { path: '/portfolio/:slug', label: 'Case Study', pageFile: 'CaseStudyDetailPage' },
  { path: '/insights', label: 'Insights', pageFile: 'InsightsPage' },
  { path: '/insights/:slug', label: 'Article', pageFile: 'InsightDetailPage' },
  { path: '/contact', label: 'Contact', pageFile: 'ContactPage' },
];
