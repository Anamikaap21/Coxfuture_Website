import { COMPANY_INFO } from '../data/company.js';
import { SERVICES } from '../data/services.js';
import { SERVICE_CONTENT } from '../data/serviceContent.js';
import { INDUSTRIES } from '../data/industries.js';

export const SITE_URL = 'https://coxfuture.com';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/images/og-coxfuture.png`;

const INDEX_ROBOTS = 'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1';
const NOINDEX_ROBOTS = 'noindex,follow';

const PAGES = {
  ...Object.fromEntries(INDUSTRIES.map((industry) => [
    `/industries/${industry.slug}`,
    {
      title: `${industry.name} Software Solutions | CoxFuture`,
      description: industry.shortDescription,
      label: industry.name,
    },
  ])),
  '/': {
    title: 'Software Development Company in Noida Sector 63 | CoxFuture',
    description:
      'CoxFuture builds websites, mobile apps and custom software in Noida for businesses across India and internationally. Discuss your project with us.',
    label: 'Home',
  },
  '/about': {
    title: 'About CoxFuture Technologies | Noida',
    description:
      'Learn about CoxFuture Technologies, its Noida base and its focus on website and mobile app development for clients in India and internationally.',
    label: 'About',
  },
  '/services': {
    title: 'Software Development Services in Noida | CoxFuture',
    description:
      'Explore website and mobile app development, custom software and other engineering services from CoxFuture, based in Noida and serving clients across India.',
    label: 'Services',
  },
  '/industries': {
    title: 'Industry-Focused Software Solutions | CoxFuture',
    description:
      'See how CoxFuture builds software and digital products for healthcare, education, e-commerce, finance, real estate, logistics and other industries.',
    label: 'Industries',
  },
  '/portfolio': {
    title: 'Software Projects & Case Studies | CoxFuture',
    description:
      'Explore CoxFuture project examples across software, web and mobile development, with details on the business challenges, solutions and technologies.',
    label: 'Portfolio',
  },
  '/contact': {
    title: 'Contact CoxFuture | Noida Technology Team',
    description:
      'Contact CoxFuture about website development, mobile apps, SEO or Meta Ads. Based in Noida, we accept projects across India and internationally.',
    label: 'Contact',
  },
  '/careers': {
    title: 'Careers at CoxFuture | Join Our Team',
    description:
      'Explore career opportunities at CoxFuture Technologies and work with a team building software, web, mobile, cloud and AI solutions.',
    label: 'Careers',
  },
  '/privacy-policy': {
    title: 'Privacy Policy | CoxFuture',
    description: 'Read how CoxFuture Technologies handles information submitted through this website.',
    label: 'Privacy Policy',
    indexable: false,
  },
  '/terms-of-service': {
    title: 'Terms of Service | CoxFuture',
    description: 'Review the terms that apply to use of the CoxFuture Technologies website.',
    label: 'Terms of Service',
    indexable: false,
  },
};

const SERVICE_METADATA = Object.fromEntries(
  Object.entries(SERVICE_CONTENT).map(([slug, { title, description }]) => [slug, { title, description }])
);

const SERVICE_PATHS = SERVICES.map((service) => `/services/${service.slug}`);

export const PRERENDER_PATHS = [
  ...Object.keys(PAGES),
  ...SERVICE_PATHS,
];

export const SITEMAP_PATHS = PRERENDER_PATHS.filter((path) => {
  const service = path.startsWith('/services/')
    ? SERVICES.find((item) => `/services/${item.slug}` === path)
    : null;
  return service ? true : PAGES[path]?.indexable !== false;
});

function normalizePath(pathname) {
  if (!pathname || pathname === '/') return '/';
  return pathname.replace(/\/+$/, '') || '/';
}

function absoluteUrl(pathname) {
  return new URL(pathname, `${SITE_URL}/`).toString();
}

function getBreadcrumbs(pathname, service) {
  if (pathname === '/') return [];

  const items = [{ name: 'Home', url: `${SITE_URL}/` }];
  if (service) {
    items.push({ name: 'Services', url: `${SITE_URL}/services` });
    items.push({ name: service.title, url: absoluteUrl(pathname) });
    return items;
  }

  const page = PAGES[pathname];
  if (page && pathname.startsWith('/industries/')) {
    items.push({ name: 'Industries', url: `${SITE_URL}/industries` });
  }
  if (page) items.push({ name: page.label, url: absoluteUrl(pathname) });
  return items;
}

function getStructuredData(pathname, page, service) {
  const organizationId = `${SITE_URL}/#organization`;
  const websiteId = `${SITE_URL}/#website`;
  const graph = [
    {
      '@type': 'Organization',
      '@id': organizationId,
      name: COMPANY_INFO.name,
      url: `${SITE_URL}/`,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}${COMPANY_INFO.logo}`,
      },
      email: COMPANY_INFO.email,
      telephone: COMPANY_INFO.phones,
      sameAs: COMPANY_INFO.socials.map((social) => {
        const url = new URL(social.href);
        return `${url.origin}${url.pathname}`;
      }),
    },
    {
      '@type': 'ProfessionalService',
      '@id': `${SITE_URL}/#localbusiness`,
      name: COMPANY_INFO.name,
      url: `${SITE_URL}/`,
      image: DEFAULT_OG_IMAGE,
      email: COMPANY_INFO.email,
      telephone: COMPANY_INFO.phones,
      address: {
        '@type': 'PostalAddress',
        streetAddress: `${COMPANY_INFO.address.line1}, Sector 63`,
        addressLocality: 'Noida',
        addressRegion: 'Uttar Pradesh',
        postalCode: '201309',
        addressCountry: 'IN',
      },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
          opens: '10:00',
          closes: '19:00',
        },
      ],
      areaServed: ['Noida', 'North India', 'India', 'International clients'],
      parentOrganization: { '@id': organizationId },
    },
    {
      '@type': 'WebSite',
      '@id': websiteId,
      url: `${SITE_URL}/`,
      name: COMPANY_INFO.name,
      publisher: { '@id': organizationId },
      inLanguage: 'en-IN',
    },
    {
      '@type': 'WebPage',
      '@id': `${absoluteUrl(pathname)}#webpage`,
      url: absoluteUrl(pathname),
      name: page.title,
      description: page.description,
      isPartOf: { '@id': websiteId },
      about: { '@id': organizationId },
      inLanguage: 'en-IN',
    },
  ];

  if (service) {
    graph.push({
      '@type': 'Service',
      '@id': `${absoluteUrl(pathname)}#service`,
      name: service.title,
      serviceType: service.title,
      description: SERVICE_CONTENT[service.slug].intro,
      url: absoluteUrl(pathname),
      provider: { '@id': organizationId },
      areaServed: ['Noida', 'North India', 'India', 'International clients'],
    });
  }

  const breadcrumbs = getBreadcrumbs(pathname, service);
  if (breadcrumbs.length > 1) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbs.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        item: item.url,
      })),
    });
  }

  return { '@context': 'https://schema.org', '@graph': graph };
}

export function getSeoMetadata(pathname) {
  const path = normalizePath(pathname);

  if (path === '/team') {
    return {
      ...getSeoMetadata('/about'),
      robots: NOINDEX_ROBOTS,
    };
  }

  const serviceMatch = path.match(/^\/services\/([^/]+)$/);
  const service = serviceMatch
    ? SERVICES.find((item) => item.slug === serviceMatch[1])
    : null;
  const serviceSeo = service ? SERVICE_METADATA[service.slug] : null;
  const page = service && serviceSeo
    ? {
        ...serviceSeo,
        label: service.title,
      }
    : PAGES[path];

  if (!page) {
    const notFound = {
      title: 'Page Not Found | CoxFuture',
      description: 'The page you requested could not be found on the CoxFuture website.',
      label: 'Page Not Found',
      indexable: false,
    };
    return {
      ...notFound,
      robots: NOINDEX_ROBOTS,
      canonical: null,
      ogImage: DEFAULT_OG_IMAGE,
      structuredData: null,
    };
  }

  return {
    ...page,
    robots: page.indexable === false ? NOINDEX_ROBOTS : INDEX_ROBOTS,
    canonical: absoluteUrl(path),
    ogImage: DEFAULT_OG_IMAGE,
    structuredData: getStructuredData(path, page, service),
  };
}
