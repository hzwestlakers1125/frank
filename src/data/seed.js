import { generateId, addDays } from '../utils/helpers.js';

const c1 = 'c-phc360';
const c2 = 'c-wasteaway';
const c3 = 'c-mortgageforces';
const c4 = 'c-idealroofing';
const c5 = 'c-trexity';
const c6 = 'c-sellerdentistry';
const c7 = 'c-evoperformance';
const c8 = 'c-fashiontakes';
const c9 = 'c-bytownblues';

const p1 = 'p-phc-content';
const p2 = 'p-phc-video';
const p3 = 'p-waste-carousels';
const p4 = 'p-waste-gads';
const p5 = 'p-mf-metaads';
const p6 = 'p-mf-newsletter';
const p7 = 'p-ir-graphics';
const p8 = 'p-ir-website';
const p9 = 'p-trex-strategy';
const p10 = 'p-sd-carousels';
const p11 = 'p-sd-landing';
const p12 = 'p-evo-videos';
const p13 = 'p-evo-ads';
const p14 = 'p-fta-graphics';
const p15 = 'p-bb-highlights';
const p16 = 'p-bb-gameday';

export const seedData = {
  clients: [
    {
      id: c1, name: 'PHC360', status: 'active', priority: 'high',
      notes: 'Key retainer client. Very responsive. Monthly reporting required.',
      brandVoice: 'Professional, health-focused, clear, empathetic',
      postingSchedule: 'Mon, Wed, Fri',
      contentIdeas: 'Patient education series, staff spotlights, health tips',
      driveLink: '', canvaLink: '', meetingNotes: '', pendingApprovals: '',
      createdAt: new Date().toISOString(),
    },
    {
      id: c2, name: 'Waste Away Ottawa', status: 'active', priority: 'medium',
      notes: 'Eco-friendly junk removal. Focus on sustainability messaging.',
      brandVoice: 'Eco-friendly, community-focused, approachable, trustworthy',
      postingSchedule: 'Tue, Thu',
      contentIdeas: 'Before/after cleanouts, eco tips, local area focus',
      driveLink: '', canvaLink: '', meetingNotes: '', pendingApprovals: '',
      createdAt: new Date().toISOString(),
    },
    {
      id: c3, name: 'Mortgage Forces', status: 'active', priority: 'high',
      notes: 'Mortgage broker. Needs fast turnaround on rate content when market moves.',
      brandVoice: 'Trust-building, professional, financial expertise, approachable',
      postingSchedule: 'Mon, Wed, Fri, Sat',
      contentIdeas: 'Rate updates, first-time buyer guides, mortgage FAQs',
      driveLink: '', canvaLink: '', meetingNotes: '', pendingApprovals: '',
      createdAt: new Date().toISOString(),
    },
    {
      id: c4, name: 'Ideal Roofing', status: 'active', priority: 'medium',
      notes: 'Seasonal peaks in spring and fall. Push storm damage content after weather events.',
      brandVoice: 'Reliable, local, straightforward, quality-focused',
      postingSchedule: 'Tue, Fri',
      contentIdeas: 'Seasonal maintenance tips, project showcases, warranties',
      driveLink: '', canvaLink: '', meetingNotes: '', pendingApprovals: '',
      createdAt: new Date().toISOString(),
    },
    {
      id: c5, name: 'Trexity', status: 'active', priority: 'low',
      notes: 'Last-mile delivery tech. B2B focus. LinkedIn is main channel.',
      brandVoice: 'Tech-forward, logistics, efficient, innovative',
      postingSchedule: 'Mon, Thu',
      contentIdeas: 'Delivery stats, retailer success stories, tech updates',
      driveLink: '', canvaLink: '', meetingNotes: '', pendingApprovals: '',
      createdAt: new Date().toISOString(),
    },
    {
      id: c6, name: 'Seller & Laframboise Dentistry', status: 'active', priority: 'medium',
      notes: 'Family dental practice in Ottawa. French/English bilingual preferred for some posts.',
      brandVoice: 'Friendly, professional, community-focused, welcoming',
      postingSchedule: 'Mon, Wed',
      contentIdeas: 'Dental hygiene tips, patient stories, before/after, staff intros',
      driveLink: '', canvaLink: '', meetingNotes: '', pendingApprovals: '',
      createdAt: new Date().toISOString(),
    },
    {
      id: c7, name: 'EVO Performance', status: 'active', priority: 'high',
      notes: 'High-energy fitness brand. Short-form video is key. Very active on Instagram/TikTok.',
      brandVoice: 'High energy, motivational, athletic, bold, aspirational',
      postingSchedule: 'Daily',
      contentIdeas: 'Training clips, athlete spotlights, challenges, nutrition tips',
      driveLink: '', canvaLink: '', meetingNotes: '', pendingApprovals: '',
      createdAt: new Date().toISOString(),
    },
    {
      id: c8, name: 'Fashion Takes Action', status: 'active', priority: 'low',
      notes: 'Non-profit sustainable fashion org. Budget-conscious. Educational content priority.',
      brandVoice: 'Sustainable fashion, activism, conscious, educational, empowering',
      postingSchedule: 'Tue, Thu, Sat',
      contentIdeas: 'Slow fashion tips, brand spotlights, impact stats, thrift hauls',
      driveLink: '', canvaLink: '', meetingNotes: '', pendingApprovals: '',
      createdAt: new Date().toISOString(),
    },
    {
      id: c9, name: 'Bytown Blues Rugby', status: 'active', priority: 'medium',
      notes: 'Local rugby club. Game day content is critical. Community energy is the brand.',
      brandVoice: 'Community, sport, exciting, local pride, team spirit',
      postingSchedule: 'Mon, Wed, Game days',
      contentIdeas: 'Match highlights, player profiles, training content, event promos',
      driveLink: '', canvaLink: '', meetingNotes: '', pendingApprovals: '',
      createdAt: new Date().toISOString(),
    },
  ],

  projects: [
    { id: p1, clientId: c1, name: 'June Content Calendar', type: 'Monthly content calendar', startDate: addDays(-5), dueDate: addDays(7), status: 'in-progress', priority: 'high', description: 'Full month social content calendar for June across all platforms.' },
    { id: p2, clientId: c1, name: 'Patient Testimonial Videos', type: 'Short-form video batch', startDate: addDays(-10), dueDate: addDays(14), status: 'waiting-client', priority: 'medium', description: 'Series of 5 short patient testimonial videos for Instagram Reels.' },
    { id: p3, clientId: c2, name: 'Eco Campaign Carousels', type: 'Carousel posts', startDate: addDays(-3), dueDate: addDays(10), status: 'in-progress', priority: 'medium', description: '4 carousel posts for the summer eco awareness campaign.' },
    { id: p4, clientId: c2, name: 'Google Ads — Summer', type: 'Google Ads', startDate: addDays(0), dueDate: addDays(21), status: 'not-started', priority: 'high', description: 'Google Search campaign targeting summer junk removal bookings.' },
    { id: p5, clientId: c3, name: 'First-Time Buyer Campaign', type: 'Meta Ads', startDate: addDays(-7), dueDate: addDays(3), status: 'needs-review', priority: 'high', description: 'Facebook/Instagram ad campaign targeting first-time homebuyers.' },
    { id: p6, clientId: c3, name: 'June Newsletter', type: 'Email newsletter', startDate: addDays(-2), dueDate: addDays(5), status: 'in-progress', priority: 'medium', description: 'Monthly email newsletter with market updates and mortgage tips.' },
    { id: p7, clientId: c4, name: 'Spring Service Graphics', type: 'Static graphics', startDate: addDays(-5), dueDate: addDays(4), status: 'in-progress', priority: 'medium', description: 'Set of 8 static graphics promoting spring roofing inspections.' },
    { id: p8, clientId: c4, name: 'Website Homepage Update', type: 'Website updates', startDate: addDays(2), dueDate: addDays(18), status: 'not-started', priority: 'low', description: 'Refresh the hero section, update services list, add new project photos.' },
    { id: p9, clientId: c5, name: 'Q2 Content Strategy Deck', type: 'Strategy deck', startDate: addDays(-1), dueDate: addDays(8), status: 'in-progress', priority: 'medium', description: 'Content strategy presentation deck for Q2 LinkedIn campaign.' },
    { id: p10, clientId: c6, name: 'Dental Care Carousels', type: 'Carousel posts', startDate: addDays(-4), dueDate: addDays(6), status: 'in-progress', priority: 'medium', description: '3 educational carousel posts on dental hygiene topics.' },
    { id: p11, clientId: c6, name: 'Invisalign Landing Page', type: 'Landing page', startDate: addDays(5), dueDate: addDays(25), status: 'not-started', priority: 'high', description: 'Dedicated landing page for the Invisalign promotion running in July.' },
    { id: p12, clientId: c7, name: 'Training Video Series', type: 'Short-form video batch', startDate: addDays(-8), dueDate: addDays(2), status: 'needs-review', priority: 'high', description: 'Batch of 6 workout/training short-form videos for Instagram and TikTok.' },
    { id: p13, clientId: c7, name: 'Summer Camp Meta Ads', type: 'Meta Ads', startDate: addDays(0), dueDate: addDays(12), status: 'not-started', priority: 'high', description: 'Facebook/Instagram ads promoting the summer training camp signups.' },
    { id: p14, clientId: c8, name: 'Sustainability Report Graphics', type: 'Static graphics', startDate: addDays(-6), dueDate: addDays(9), status: 'waiting-client', priority: 'low', description: 'Social media graphics summarizing key stats from the annual report.' },
    { id: p15, clientId: c9, name: 'Season Highlight Reels', type: 'Short-form video batch', startDate: addDays(-3), dueDate: addDays(11), status: 'in-progress', priority: 'medium', description: 'Weekly game highlight reels for Instagram Reels and Facebook.' },
    { id: p16, clientId: c9, name: 'Game Day Post Templates', type: 'Static graphics', startDate: addDays(0), dueDate: addDays(30), status: 'in-progress', priority: 'medium', description: 'Ongoing game day announcement and result post templates.' },
  ],

  tasks: [
    // PHC360 — June Content Calendar
    { id: generateId(), projectId: p1, clientId: c1, title: 'Draft June content plan outline', status: 'done', priority: 'high', type: 'Strategy', dueDate: addDays(-3), completed: true, notes: '', links: '' },
    { id: generateId(), projectId: p1, clientId: c1, title: 'Write captions for Week 1 posts', status: 'in-progress', priority: 'high', type: 'Caption writing', dueDate: addDays(1), completed: false, notes: '6 posts to write', links: '' },
    { id: generateId(), projectId: p1, clientId: c1, title: 'Design graphics for Week 1', status: 'todo', priority: 'high', type: 'Graphic design', dueDate: addDays(2), completed: false, notes: '', links: '' },
    { id: generateId(), projectId: p1, clientId: c1, title: 'Send Week 1 content for client approval', status: 'waiting-client', priority: 'high', type: 'Client communication', dueDate: addDays(4), completed: false, notes: 'Sent Monday via email', links: '' },
    { id: generateId(), projectId: p1, clientId: c1, title: 'Schedule and post Week 1 content', status: 'backlog', priority: 'medium', type: 'Posting', dueDate: addDays(7), completed: false, notes: '', links: '' },
    // PHC360 — Patient Testimonials
    { id: generateId(), projectId: p2, clientId: c1, title: 'Write testimonial video scripts (x5)', status: 'waiting-client', priority: 'medium', type: 'Script writing', dueDate: addDays(5), completed: false, notes: 'Waiting on patient contact list from PHC360', links: '' },
    { id: generateId(), projectId: p2, clientId: c1, title: 'Coordinate filming schedule', status: 'backlog', priority: 'medium', type: 'Filming', dueDate: addDays(10), completed: false, notes: '', links: '' },
    // Waste Away Ottawa — Eco Carousels
    { id: generateId(), projectId: p3, clientId: c2, title: 'Research eco campaign messaging angles', status: 'done', priority: 'medium', type: 'Research', dueDate: addDays(-2), completed: true, notes: '', links: '' },
    { id: generateId(), projectId: p3, clientId: c2, title: 'Design carousel 1 — Why Recycle Right', status: 'in-progress', priority: 'medium', type: 'Graphic design', dueDate: addDays(3), completed: false, notes: '', links: '' },
    { id: generateId(), projectId: p3, clientId: c2, title: 'Design carousel 2 — Service Overview', status: 'todo', priority: 'medium', type: 'Graphic design', dueDate: addDays(5), completed: false, notes: '', links: '' },
    { id: generateId(), projectId: p3, clientId: c2, title: 'Write captions for all 4 carousels', status: 'todo', priority: 'medium', type: 'Caption writing', dueDate: addDays(6), completed: false, notes: '', links: '' },
    // Waste Away Ottawa — Google Ads
    { id: generateId(), projectId: p4, clientId: c2, title: 'Keyword research for summer campaign', status: 'todo', priority: 'high', type: 'Research', dueDate: addDays(2), completed: false, notes: '', links: '' },
    { id: generateId(), projectId: p4, clientId: c2, title: 'Write ad copy — 3 headline variants', status: 'backlog', priority: 'high', type: 'Ads', dueDate: addDays(7), completed: false, notes: '', links: '' },
    // Mortgage Forces — Meta Ads
    { id: generateId(), projectId: p5, clientId: c3, title: 'Create ad creatives (4 variants)', status: 'needs-review', priority: 'high', type: 'Graphic design', dueDate: addDays(0), completed: false, notes: 'Submitted for review Monday', links: '' },
    { id: generateId(), projectId: p5, clientId: c3, title: 'Write ad copy for all variants', status: 'done', priority: 'high', type: 'Ads', dueDate: addDays(-2), completed: true, notes: '', links: '' },
    { id: generateId(), projectId: p5, clientId: c3, title: 'Launch and monitor campaign', status: 'backlog', priority: 'high', type: 'Ads', dueDate: addDays(3), completed: false, notes: '', links: '' },
    // Mortgage Forces — Newsletter
    { id: generateId(), projectId: p6, clientId: c3, title: 'Write newsletter body content', status: 'in-progress', priority: 'medium', type: 'Script writing', dueDate: addDays(2), completed: false, notes: '', links: '' },
    { id: generateId(), projectId: p6, clientId: c3, title: 'Design newsletter in Mailchimp', status: 'todo', priority: 'medium', type: 'Graphic design', dueDate: addDays(3), completed: false, notes: '', links: '' },
    // Ideal Roofing — Spring Graphics
    { id: generateId(), projectId: p7, clientId: c4, title: 'Design post 1 — Spring inspection promo', status: 'done', priority: 'medium', type: 'Graphic design', dueDate: addDays(-1), completed: true, notes: '', links: '' },
    { id: generateId(), projectId: p7, clientId: c4, title: 'Design post 2 — Emergency repair service', status: 'in-progress', priority: 'medium', type: 'Graphic design', dueDate: addDays(1), completed: false, notes: '', links: '' },
    { id: generateId(), projectId: p7, clientId: c4, title: 'Design posts 3–8', status: 'todo', priority: 'medium', type: 'Graphic design', dueDate: addDays(4), completed: false, notes: '', links: '' },
    // Trexity — Strategy Deck
    { id: generateId(), projectId: p9, clientId: c5, title: 'Competitive landscape research', status: 'done', priority: 'medium', type: 'Research', dueDate: addDays(-1), completed: true, notes: '', links: '' },
    { id: generateId(), projectId: p9, clientId: c5, title: 'Build strategy deck slides', status: 'in-progress', priority: 'medium', type: 'Strategy', dueDate: addDays(5), completed: false, notes: '', links: '' },
    // Seller & Laframboise — Carousels
    { id: generateId(), projectId: p10, clientId: c6, title: 'Write carousel scripts (x3)', status: 'in-progress', priority: 'medium', type: 'Script writing', dueDate: addDays(2), completed: false, notes: '', links: '' },
    { id: generateId(), projectId: p10, clientId: c6, title: 'Design carousel 1 — Flossing guide', status: 'todo', priority: 'medium', type: 'Graphic design', dueDate: addDays(4), completed: false, notes: '', links: '' },
    // EVO Performance — Training Videos
    { id: generateId(), projectId: p12, clientId: c7, title: 'Edit videos 1–3', status: 'done', priority: 'high', type: 'Editing', dueDate: addDays(-2), completed: true, notes: '', links: '' },
    { id: generateId(), projectId: p12, clientId: c7, title: 'Edit videos 4–6', status: 'needs-review', priority: 'high', type: 'Editing', dueDate: addDays(0), completed: false, notes: 'Sent to client for review', links: '' },
    { id: generateId(), projectId: p12, clientId: c7, title: 'Write captions for all 6 videos', status: 'in-progress', priority: 'high', type: 'Caption writing', dueDate: addDays(1), completed: false, notes: '', links: '' },
    // EVO Performance — Summer Camp Ads
    { id: generateId(), projectId: p13, clientId: c7, title: 'Brief and strategy for summer camp ads', status: 'todo', priority: 'high', type: 'Strategy', dueDate: addDays(3), completed: false, notes: '', links: '' },
    // Fashion Takes Action
    { id: generateId(), projectId: p14, clientId: c8, title: 'Review annual sustainability report', status: 'waiting-client', priority: 'low', type: 'Research', dueDate: addDays(2), completed: false, notes: 'Waiting on PDF from client', links: '' },
    { id: generateId(), projectId: p14, clientId: c8, title: 'Design 5 infographic posts', status: 'backlog', priority: 'low', type: 'Graphic design', dueDate: addDays(9), completed: false, notes: '', links: '' },
    // Bytown Blues Rugby
    { id: generateId(), projectId: p15, clientId: c9, title: 'Edit this week\'s game highlight reel', status: 'in-progress', priority: 'medium', type: 'Editing', dueDate: addDays(1), completed: false, notes: '', links: '' },
    { id: generateId(), projectId: p15, clientId: c9, title: 'Write caption for highlight reel', status: 'todo', priority: 'medium', type: 'Caption writing', dueDate: addDays(1), completed: false, notes: '', links: '' },
    { id: generateId(), projectId: p16, clientId: c9, title: 'Design game day post template', status: 'in-progress', priority: 'medium', type: 'Graphic design', dueDate: addDays(3), completed: false, notes: '', links: '' },
    // Overdue task
    { id: generateId(), projectId: p5, clientId: c3, title: 'Send campaign performance report', status: 'in-progress', priority: 'high', type: 'Reporting', dueDate: addDays(-3), completed: false, notes: 'OVERDUE — needs to go out ASAP', links: '' },
  ],
};
