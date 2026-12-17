import 'dotenv/config';
import bcrypt from 'bcryptjs';
import { connectDB } from './config/db.js';
import Admin from './models/Admin.js';
import SiteContent from './models/SiteContent.js';
import Project from './models/Project.js';

const HERO = '/work/villa-01.webp';

const sampleProjects = [
  {
    title: 'Contemporary Villa',
    category: 'Architectural Visualisation',
    description:
      'A modern two-storey residence featuring warm timber cladding, stone textures, a balcony and carefully layered facade elements.',
    software: 'Exterior modelling · Materials · Lighting · Rendering',
    image: '/work/villa-01.webp',
    images: ['/work/villa-01.webp', '/work/villa-02.webp', '/work/villa-03.webp'],
    featured: true,
    order: 1,
    published: true,
  },
  {
    title: 'Modern Minimal Residence',
    category: 'Architectural Visualisation',
    description:
      'A clean residential facade study with strong vertical frames, contrasting textures, a front boundary wall and a detailed entry gate.',
    software: 'Facade visualisation · Scene composition · Rendering',
    image: '/work/residence-01.webp',
    images: [
      '/work/residence-01.webp',
      '/work/residence-02.webp',
      '/work/residence-03.webp',
      '/work/residence-04.webp',
      '/work/residence-05.webp',
    ],
    featured: true,
    order: 2,
    published: true,
  },
  {
    title: 'Warm Contemporary Home',
    category: 'Interior Look Development',
    description:
      'A collection of warm residential interiors, combining soft neutral finishes, wood detailing, bedroom furniture, a dining area and living spaces.',
    software: 'Interior modelling · Materials · Lighting · Rendering',
    image: '/work/home-01.webp',
    images: [
      '/work/home-01.webp',
      '/work/home-02.webp',
      '/work/home-03.webp',
      '/work/home-04.webp',
      '/work/home-05.webp',
      '/work/home-06.webp',
      '/work/home-07.webp',
      '/work/home-08.webp',
      '/work/home-09.webp',
      '/work/home-10.webp',
    ],
    featured: true,
    order: 3,
    published: true,
  },
  {
    title: 'Teal Modular Kitchen',
    category: 'Interior Look Development',
    description:
      'A compact contemporary kitchen with teal cabinetry, dark counters, a herringbone backsplash and a connected breakfast counter.',
    software: 'Kitchen visualisation · Cabinet detailing · Lighting',
    image: '/work/kitchen-01.webp',
    images: [
      '/work/kitchen-01.webp',
      '/work/kitchen-02.webp',
      '/work/kitchen-03.webp',
      '/work/kitchen-04.webp',
      '/work/kitchen-05.webp',
      '/work/kitchen-06.webp',
      '/work/kitchen-07.webp',
    ],
    featured: false,
    order: 4,
    published: true,
  },
  {
    title: 'SUNRISE Retail Counter',
    category: 'Environment & Set Dressing',
    description:
      'A branded service counter concept using a deep green and yellow palette, bright interior lighting and multiple presentation angles.',
    software: 'Commercial interior · Product-style detailing · Rendering',
    image: '/work/sunrise-01.webp',
    images: [
      '/work/sunrise-01.webp',
      '/work/sunrise-02.webp',
      '/work/sunrise-03.webp',
      '/work/sunrise-04.webp',
      '/work/sunrise-05.webp',
    ],
    featured: true,
    order: 5,
    published: true,
  },
  {
    title: 'Performance Vehicle — 4-View Study',
    category: 'Walkthrough & Cinematic Still Frames',
    description:
      'A dark, aggressive performance vehicle presented through four clean studio views: front three-quarter, top, front and rear three-quarter.',
    software: 'Vehicle form · 3D presentation · Multi-view rendering',
    image: '/work/vehicle-four-view-01.webp',
    images: [
      '/work/vehicle-four-view-01.webp',
      '/work/vehicle-four-view-02.webp',
      '/work/vehicle-four-view-03.webp',
      '/work/vehicle-four-view-04.webp',
    ],
    featured: false,
    order: 6,
    published: true,
  },
];

async function seed() {
  await connectDB(process.env.MONGODB_URI);

  const email = (process.env.ADMIN_EMAIL || 'admin@dinesh.com').toLowerCase();
  const password = process.env.ADMIN_PASSWORD || 'admin123';

  const hash = await bcrypt.hash(password, 10);
  let admin = await Admin.findOne({ email });
  if (!admin) {
    admin = await Admin.create({
      email,
      password: hash,
      name: 'Dinesh Admin',
    });
    console.log(`Admin created: ${email}`);
  } else {
    admin.password = hash;
    await admin.save();
    console.log(`Admin password synced from ADMIN_PASSWORD for: ${email}`);
  }

  await SiteContent.findOneAndUpdate(
    { key: 'main' },
    {
      $set: {
        brand: 'DINESH.C',
        role: '3D Artist · Architectural Visualisation',
        headline: 'SPACES SHAPED. THREE DIMENSIONS.',
        lead:
          'I’m Dinesh C, a 3D Artist and Generalist creating architectural exteriors, residential interiors, commercial spaces and 3D vehicle presentations. I work across modelling, materials, lighting, environment setup and rendering.',
        about:
          'I’m a 3D Artist with experience in product visualisation and architectural/interior visualisation. My workflow includes understanding the brief, modelling, UV preparation, material creation, lighting, environment setup, camera composition and final rendering.',
        aboutFocus:
          'I enjoy combining technical accuracy with clear visual storytelling to create polished images and walkthroughs for client presentations.',
        heroImage: HERO,
        aboutImage: '/work/about-portrait.webp',
        phone: '+91 7200204059',
        email: 'dineshvisuals05@gmail.com',
        location: 'Chennai, India',
        skills: [
          'Blender',
          'Unreal Engine',
          'D5 Render',
          'SketchUp',
          '3ds Max',
          'Substance Painter',
          'Substance Sampler',
          'Gaea 2.0',
          'Adobe Photoshop',
          'After Effects',
          'Premiere Pro',
          'Environment Creation',
          '3D Modelling',
          'UVs & Texturing',
          'Materials & Lighting',
          'Keyframe Animation',
        ],
        experience: [
          {
            date: 'FEB 2025 — OCT 2026',
            title: '3D Generalist',
            company: 'Amora Media Production Pvt. Ltd.',
            points: [
              '3D visual tours, interior and exterior visualisation, renders and walkthroughs.',
              'Produced realistic presentation imagery with attention to detail and accuracy.',
              'Focused on immersive quality and polished visual communication.',
            ],
          },
          {
            date: 'SEP 2023 — OCT 2024',
            title: 'Junior 3D Artist',
            company: 'Zealous Service',
            points: [
              'Product visualisation assets, modelling optimisation, texturing, lighting and rendering.',
              'Prepared production-ready assets for e-commerce and presentation use.',
            ],
          },
        ],
        education: [
          {
            title: 'B.Sc. Advanced Animation',
            detail: 'Dr. M.G.R. Educational and Research Institute · 2023',
          },
        ],
      },
    },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );
  console.log('Site content ready with hero image');

  await Project.deleteMany({});
  await Project.insertMany(sampleProjects);
  console.log(`Seeded ${sampleProjects.length} projects with gallery renders`);

  console.log('Seed complete');
  process.exit(0);
}

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});
