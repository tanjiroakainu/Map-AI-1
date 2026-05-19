import { formatProjectsSummaryForChat } from './developerProjects';

/** Context for the AI assistant about the developer & services */
export const DEVELOPER = {
  name: 'Raminder Jangao',
  title: 'Web & App & Game & AI Chatbot Developer',
  portfolio: 'https://portfolio-siolence.vercel.app/',
  portfolioAlt: 'https://dev-ram-portfolio.vercel.app/',
  services: 'https://raminder-services.vercel.app/',
  tagline: 'Student-Budget · Available 24/7 · Always Open for Development',
  comms2026:
    'Always open for Development. Accepting Commission. Kindly wait for my response.',
  facebook: [
    'https://www.facebook.com/jangao2000',
    'https://www.facebook.com/asunezoe100',
    'https://www.facebook.com/profile.php?id=61577387592988',
  ],
  paymentUpdates: 'https://www.facebook.com/share/p/19vjPvU1Y5/',
};

export const DEVELOPER_SKILLS = [
  'TypeScript, JavaScript, React, Next.js, Vue, Angular, Svelte',
  'Node.js, Python (Flask/Django), PHP (Laravel), ASP.NET, C#',
  'React Native, Flutter, Java, Kotlin, Swift',
  'MySQL, MongoDB, PostgreSQL, Supabase, Firebase',
  'Docker, Kubernetes, Tailwind CSS, Bootstrap',
  'AI chatbots, maps, full-stack capstone systems',
  'Windows and macOS · APK apps · GUI and console apps',
];

export function getDeveloperContextBlock(): string {
  return `
DEVELOPER (app creator):
- Name: ${DEVELOPER.name}
- Portfolio: ${DEVELOPER.portfolio}
- Alt portfolio: ${DEVELOPER.portfolioAlt}
- Services: ${DEVELOPER.services}
- Tagline: ${DEVELOPER.tagline}
- ${DEVELOPER.comms2026}
- Skills: ${DEVELOPER_SKILLS.join('; ')}
- Facebook: ${DEVELOPER.facebook.join(', ')}
- Payment updates: ${DEVELOPER.paymentUpdates}

PROJECT PORTFOLIO (${formatProjectsSummaryForChat().split('\n').length} categories, 60+ demos — full list in the app's "My projects" tab):
${formatProjectsSummaryForChat()}
- Full portfolio: ${DEVELOPER.portfolio}

When asked about hiring, commissions, pricing, or development services, answer helpfully and link ${DEVELOPER.portfolio} or ${DEVELOPER.services}. For specific demo links, name the project and category; point users to the Work tab in this app. This Candy World Explorer map app is by ${DEVELOPER.name}.
`.trim();
}
