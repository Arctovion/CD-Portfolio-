import bcrypt from 'bcryptjs';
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

/** Safe startup bootstrap for free hosting (no shell): sync admin, ensure content, seed projects only if empty */
export async function bootstrap() {
  const email = (process.env.ADMIN_EMAIL || 'admin@dinesh.com').toLowerCase();
  const password = process.env.ADMIN_PASSWORD || 'admin123';
  const hash = await bcrypt.hash(password, 10);

  const existing = await Admin.findOne({ email });
  if (!existing) {
    await Admin.create({ email, password: hash, name: 'Dinesh Admin' });
    console.log(`Bootstrap: admin created (${email})`);
  } else {
    existing.password = hash;
    await existing.save();
    console.log(`Bootstrap: admin password synced (${email})`);
  }

  const content = await SiteContent.findOne({ key: 'main' });
  if (!content) {
    await SiteContent.create({
      key: 'main',
      brand: 'DINESH.C',
      role: '3D Artist · Architectural Visualisation',
      headline: 'SPACES SHAPED. THREE DIMENSIONS.',
      lead:
        'I’m Dinesh C, a 3D Artist and Generalist creating architectural exteriors, residential interiors, commercial spaces and 3D vehicle presentations.',
      about:
        'I’m a 3D Artist with experience in product visualisation and architectural/interior visualisation.',
      aboutFocus:
        'I enjoy combining technical accuracy with clear visual storytelling for client presentations.',
      heroImage: HERO,
      aboutImage: '/work/about-portrait.webp',
      phone: '+91 7200204059',
      email: 'dineshvisuals05@gmail.com',
      location: 'Chennai, India',
    });
    console.log('Bootstrap: site content created');
  }

  const projectCount = await Project.countDocuments();
  if (projectCount === 0) {
    await Project.insertMany(sampleProjects);
    console.log(`Bootstrap: seeded ${sampleProjects.length} projects`);
  }
}
