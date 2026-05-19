export type ProjectCategory =
  | 'portfolio'
  | 'ai-systems'
  | 'management'
  | 'chatbots'
  | 'maps-3d'
  | 'games'
  | 'social'
  | 'resources';

export interface DeveloperProject {
  id: string;
  title: string;
  url: string;
  category: ProjectCategory;
  description?: string;
}

export const PROJECT_CATEGORY_LABELS: Record<ProjectCategory, string> = {
  portfolio: 'Portfolio & Services',
  'ai-systems': 'AI Systems',
  management: 'Management & Booking Systems',
  chatbots: 'AI Chatbots',
  'maps-3d': 'Maps, 3D & Visualization',
  games: 'Games & Interactive',
  social: 'Social & Facebook',
  resources: 'Drive & Resources',
};

function u(url: string): string {
  const trimmed = url.trim();
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) return trimmed;
  return `https://${trimmed}`;
}

/** All mockup / demo projects by Raminder Jangao */
export const DEVELOPER_PROJECTS: DeveloperProject[] = [
  // Portfolio & services
  { id: 'p1', title: 'Portfolio (Siolence)', url: u('portfolio-siolence.vercel.app'), category: 'portfolio', description: 'Main developer portfolio' },
  { id: 'p2', title: 'Dev Ram Portfolio', url: u('dev-ram-portfolio.vercel.app'), category: 'portfolio' },
  { id: 'p3', title: 'Raminder Services', url: u('raminder-services.vercel.app'), category: 'portfolio', description: 'Development services' },
  { id: 'p4', title: 'Services — About', url: u('raminder-services.vercel.app/about'), category: 'portfolio' },
  { id: 'p5', title: 'Raminder Jangao Portfolio', url: u('raminderjangao.vercel.app'), category: 'portfolio' },
  { id: 'p6', title: 'Portfolio Ram Jet', url: u('portfolio-ram-jet.vercel.app'), category: 'portfolio' },
  { id: 'p7', title: 'Portfolio 123 Pink', url: u('portfolio123-pink.vercel.app'), category: 'portfolio' },
  { id: 'p8', title: 'Vue Dev Ram (Customer)', url: u('vue-dev-ram.vercel.app/customer'), category: 'portfolio' },

  // AI systems
  { id: 'ai1', title: 'House Rental AI', url: u('house-rental-ai.vercel.app'), category: 'ai-systems' },
  { id: 'ai2', title: 'Drive Ease AI', url: u('drive-ease-ai.vercel.app'), category: 'ai-systems' },
  { id: 'ai3', title: 'School Report System AI', url: u('school-report-system-ai.vercel.app'), category: 'ai-systems' },
  { id: 'ai4', title: 'Document AI Verification', url: u('document-ai-verification-system.vercel.app'), category: 'ai-systems' },
  { id: 'ai5', title: 'Resident AI Management', url: u('resident-ai-management-system.vercel.app'), category: 'ai-systems' },
  { id: 'ai6', title: 'AI Barangay System', url: u('ai-barangay-system.vercel.app/home'), category: 'ai-systems' },
  { id: 'ai7', title: 'AI Charts Assistant', url: u('ai-charts-assistant.vercel.app'), category: 'ai-systems' },
  { id: 'ai8', title: 'System AI Guide', url: u('system-ai-guide.vercel.app/home'), category: 'ai-systems' },
  { id: 'ai9', title: 'AI System 123', url: u('ai-system123.vercel.app'), category: 'ai-systems' },
  { id: 'ai10', title: 'Lab Test System', url: u('labtestsystem.vercel.app'), category: 'ai-systems' },
  { id: 'ai11', title: '8 Roles Base System', url: u('8-roles-base-system.vercel.app'), category: 'ai-systems' },
  { id: 'ai12', title: 'Galaxy Nutrition System', url: u('galaxy-nutrition-system.vercel.app'), category: 'ai-systems' },

  // Management & booking
  { id: 'm1', title: 'Event Venue Rental', url: u('event-venue-rental-system.vercel.app'), category: 'management' },
  { id: 'm2', title: 'Volunteer Management', url: u('volunteer-management-system12.vercel.app'), category: 'management' },
  { id: 'm3', title: 'Employee Farm Management', url: u('employee-farm-management-3-3.vercel.app'), category: 'management' },
  { id: 'm4', title: 'Hospital Management', url: u('hospital-management-system-4-4.vercel.app'), category: 'management' },
  { id: 'm5', title: 'Bus Reservation', url: u('bus-reservation-dusky.vercel.app'), category: 'management' },
  { id: 'm6', title: 'Facility Reservation', url: u('facility-reservation-system-beta.vercel.app/client'), category: 'management' },
  { id: 'm7', title: 'Teeth Layout System', url: u('teeth-layout-system.vercel.app'), category: 'management' },
  { id: 'm8', title: 'Parking Area Mapping', url: u('parking-area-mapping.vercel.app'), category: 'management' },
  { id: 'm9', title: 'Lot Visualization', url: u('lot-visualization-customize-abqw.vercel.app'), category: 'management' },
  { id: 'm10', title: 'Quiz System', url: u('quiz-system-lovat.vercel.app/home'), category: 'management' },
  { id: 'm11', title: 'Class System', url: u('class-system-xi.vercel.app'), category: 'management' },
  { id: 'm12', title: 'Books System', url: u('books-three-nu.vercel.app'), category: 'management' },
  { id: 'm13', title: 'Voting System', url: u('voting-system123.vercel.app/home'), category: 'management' },
  { id: 'm14', title: 'Fire Incident System', url: u('fire-incident-system-7gkj.vercel.app'), category: 'management' },
  { id: 'm15', title: 'Crime System', url: u('crimesystem123.vercel.app'), category: 'management' },
  { id: 'm16', title: 'Scaling System', url: u('scaling23456.vercel.app'), category: 'management' },

  // Chatbots
  { id: 'c1', title: 'Main Chatbot', url: u('mainchatbot.vercel.app'), category: 'chatbots' },
  { id: 'c2', title: 'Chatbot Dev HH17', url: u('chatbot1-dev-hh17.vercel.app'), category: 'chatbots' },
  { id: 'c3', title: 'Chatbot Development 2', url: u('chatbot2-development2.vercel.app'), category: 'chatbots' },
  { id: 'c4', title: 'AI Chatbot App (TinyURL)', url: u('tinyurl.com/2p2d76mx'), category: 'chatbots' },
  { id: 'c5', title: 'AI Chatbot App 2', url: u('tinyurl.com/bdwm56p6'), category: 'chatbots' },
  { id: 'c6', title: 'AI Chatbot App 3', url: u('tinyurl.com/3kbctse9'), category: 'chatbots' },
  { id: 'c7', title: 'AI Chatbot App 4', url: u('tinyurl.com/45p87t4h'), category: 'chatbots' },

  // Maps, 3D, cultural
  { id: 'map1', title: 'Cultural Map Journey', url: u('cultural-map-journeyv1.vercel.app'), category: 'maps-3d', description: 'Cultural map experience' },
  { id: 'map2', title: '3D Simulation Chi', url: u('3-d-simulation-chi.vercel.app'), category: 'maps-3d' },
  { id: 'map3', title: 'Snowy Walking World', url: u('snowy-walking-world.vercel.app'), category: 'maps-3d' },
  { id: 'map4', title: '3D Space Simulation', url: u('3-d-space-simulation.vercel.app'), category: 'maps-3d' },
  { id: 'map5', title: '3D Simulation Iota', url: u('3-d-simulation-iota.vercel.app'), category: 'maps-3d' },
  { id: 'map6', title: '3D Simulation Demo', url: u('3-dasdasdasd.vercel.app'), category: 'maps-3d' },
  { id: 'map7', title: 'React House Weld', url: u('react-house-weld.vercel.app'), category: 'maps-3d' },

  // Games
  { id: 'g1', title: 'Enter the Blood Harvest', url: u('enter-the-blood-harvest.vercel.app'), category: 'games' },
  { id: 'g2', title: 'Tales Web', url: u('tales-web-wpjg.vercel.app'), category: 'games' },

  // Social & Facebook
  { id: 's1', title: 'Facebook — Jangao', url: u('www.facebook.com/jangao2000'), category: 'social' },
  { id: 's2', title: 'Facebook — Asunezoe', url: u('www.facebook.com/asunezoe100'), category: 'social' },
  { id: 's3', title: 'Facebook — Profile', url: u('www.facebook.com/profile.php?id=61577387592988'), category: 'social' },
  { id: 's4', title: 'Payment Updates (FB)', url: u('www.facebook.com/share/p/19vjPvU1Y5/'), category: 'social' },
  { id: 's5', title: 'Facebook Share', url: u('www.facebook.com/share/p/1DczVX2BfQ/'), category: 'social' },
  { id: 's6', title: 'Facebook Share 2', url: u('www.facebook.com/share/p/14a1mzJDea5/'), category: 'social' },
  { id: 's7', title: 'System Database (FB)', url: u('www.facebook.com/share/p/1EezCydQqe/'), category: 'social' },

  // Google Drive
  { id: 'r1', title: 'Google Drive Folder 1', url: u('drive.google.com/drive/folders/1yrZKgxOqadGXe-R_N3rnvlGPvXk3Djl_'), category: 'resources' },
  { id: 'r2', title: 'Google Drive Folder 2', url: u('drive.google.com/drive/folders/14oCsZ9hRkYt4f4eTLFJz38MuxzWpY2TY'), category: 'resources' },
  { id: 'r3', title: 'Google Drive Folder 3', url: u('drive.google.com/drive/folders/1SO5N2i7_lWo76m5SJJVY9HWY93VEsLf0'), category: 'resources' },
];

export const PROJECT_CATEGORIES = Object.keys(PROJECT_CATEGORY_LABELS) as ProjectCategory[];

export function getProjectsByCategory(category: ProjectCategory): DeveloperProject[] {
  return DEVELOPER_PROJECTS.filter((p) => p.category === category);
}

export function getAllProjectUrls(): string[] {
  return DEVELOPER_PROJECTS.map((p) => p.url);
}

export function formatProjectsForChat(): string {
  return PROJECT_CATEGORIES.map((cat) => {
    const items = getProjectsByCategory(cat);
    const lines = items.map((p) => `  - ${p.title}: ${p.url}`).join('\n');
    return `${PROJECT_CATEGORY_LABELS[cat]}:\n${lines}`;
  }).join('\n\n');
}

/** Compact summary for AI system prompt (avoids token limits / provider errors) */
export function formatProjectsSummaryForChat(): string {
  return PROJECT_CATEGORIES.map((cat) => {
    const items = getProjectsByCategory(cat);
    const samples = items
      .slice(0, 3)
      .map((p) => p.title)
      .join(', ');
    return `- ${PROJECT_CATEGORY_LABELS[cat]} (${items.length}): e.g. ${samples}${items.length > 3 ? ', …' : ''}`;
  }).join('\n');
}
