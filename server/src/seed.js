import 'dotenv/config';
import bcrypt from 'bcryptjs';
import { connectDB } from './config/db.js';
import Admin from './models/Admin.js';
import SiteContent from './models/SiteContent.js';
import Project from './models/Project.js';

const DEMO_IMAGES = [
  'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&h=900&q=85',
  'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&h=900&q=85',
  'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1400&h=900&q=85',
  'https://images.unsplash.com/photo-1600210492493-0946911123ea?auto=format&fit=crop&w=1400&h=900&q=85',
  'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&h=900&q=85',
  'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1400&h=900&q=85',
];

const HERO_DEMO =
  'https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=2200&h=1400&q=85';

const sampleProjects = [
  {
    title: 'Coastal Residence Exterior',
    category: 'Architectural Visualisation',
    description: 'Facade materials, soft daylight and landscaped context for a modern coastal villa.',
    image: DEMO_IMAGES[0],
    featured: true,
    order: 1,
    published: true,
  },
  {
    title: 'Urban Facade Study',
    category: 'Architectural Visualisation',
    description: 'Clean massing, glass reflections and street-level context for presentation boards.',
    image: DEMO_IMAGES[2],
    featured: false,
    order: 2,
    published: true,
  },
  {
    title: 'Warm Minimal Living Room',
    category: 'Interior Look Development',
    description: 'Material-driven interior with layered lighting and refined furniture composition.',
    image: DEMO_IMAGES[1],
    featured: true,
    order: 3,
    published: true,
  },
  {
    title: 'Open Kitchen Concept',
    category: 'Interior Look Development',
    description: 'Cabinetry detailing, natural light shafts and lifestyle-ready camera framing.',
    image: DEMO_IMAGES[3],
    featured: false,
    order: 4,
    published: true,
  },
  {
    title: 'Hillside Pavilion',
    category: 'Environment & Set Dressing',
    description: 'Environment dressing, topography and cinematic dusk lighting for a pavilion scene.',
    image: DEMO_IMAGES[4],
    featured: true,
    order: 5,
    published: true,
  },
  {
    title: 'Boutique Lounge Atmosphere',
    category: 'Walkthrough & Cinematic Still Frames',
    description: 'Mood, materials and accent lighting developed for a boutique hospitality space.',
    image: DEMO_IMAGES[5],
    featured: false,
    order: 6,
    published: true,
  },
];

async function seed() {
  await connectDB(process.env.MONGODB_URI);

  const email = (process.env.ADMIN_EMAIL || 'admin@dinesh.com').toLowerCase();
  const password = process.env.ADMIN_PASSWORD || 'admin123';

  let admin = await Admin.findOne({ email });
  if (!admin) {
    const hash = await bcrypt.hash(password, 10);
    admin = await Admin.create({
      email,
      password: hash,
      name: 'Dinesh Admin',
    });
    console.log(`Admin created: ${email} / ${password}`);
  } else {
    console.log(`Admin already exists: ${email}`);
  }

  await SiteContent.findOneAndUpdate(
    { key: 'main' },
    {
      $set: {
        brand: 'DINESH.C',
        role: '3D Artist · 3D Visualisation Artist',
        headline: 'DESIGNING SPACES. BUILDING WORLDS.',
        lead:
          'I create architectural visualisations, realistic 3D scenes and immersive environments through modelling, materials, lighting and cinematic composition.',
        heroImage: HERO_DEMO,
        phone: '+91 7200204059',
        email: 'dammydinesh1@gmail.com',
      },
    },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );
  console.log('Site content ready with hero image');

  await Project.deleteMany({});
  await Project.insertMany(sampleProjects);
  console.log(`Seeded ${sampleProjects.length} projects mapped to live categories`);

  console.log('Seed complete');
  process.exit(0);
}

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});
