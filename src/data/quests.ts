export interface Quest {
  id: string;
  title: string;
  description: string;
  media?: string;
  type?: 'image' | 'video';
  poster?: string;
}

// Add media paths from public/ when your experiments are ready.
export const quests: Quest[] = [
  {
    id: '01',
    title: 'Web3 DAO Management Dashboard',
    description:
      'A Web3 dashboard for managing DAOs and their treasury, members, and proposals.',
    type: 'video',
    media: '/quests/dao-management-flow.mp4',
  },
  {
    id: '02',
    title: 'Family Office Investments Dashboard',
    description:
      'A dashboard for managing family office investments in the public market.',
    type: 'video',
    media: '/quests/family-office-public-markets.mp4',
  },
  {
    id: '03',
    title: 'Mobile Banking App Dashboard',
    description:
      'A mobile banking app dashboard that I designed to visualize the different amounts of balances depending on the accounts selected.',
    type: 'video',
    media: '/quests/mobile-banking-loading.mp4',
  },
  {
    id: '04',
    title: 'Location Intelligence Dashboard',
    description:
      'A intelligence feature to visualize and analyze spatial data for business location planning.',
    type: 'image',
    media: '/quests/location-intelligence.webp',
  },
  {
    id: '05',
    title: 'Hero Section',
    description:
      'Using LottieLab to animate the hero section for my portfolio website (what you saw earlier).',
    type: 'video',
    media: '/quests/hero-section.mp4',
    poster: '/quests/hero-section-poster.webp',
  },
  {
    id: '06',
    title: 'Asset Management Mobile App',
    description: 'Mobile app for UNHWIs to manage their assets and investments.',
    type: 'video',
    media: '/quests/fintivio-mobile-app.mp4',
    poster: '/quests/fintivio-mobile-app-poster.webp',
  },
  {
    id: '07',
    title: 'Teaching aspiring designers',
    description:
      'Teaching aspiring designers and career switchers to get into the digital product field (Hacktiv8).',
    type: 'image',
    media: '/quests/online-class.webp',
  },
];
