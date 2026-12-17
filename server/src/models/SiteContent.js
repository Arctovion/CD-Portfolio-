import mongoose from 'mongoose';

const siteContentSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true, default: 'main' },
    brand: { type: String, default: 'DINESH.C' },
    role: { type: String, default: '3D Artist · 3D Visualisation Artist' },
    headline: { type: String, default: 'DESIGNING SPACES. BUILDING WORLDS.' },
    lead: {
      type: String,
      default:
        'I create architectural visualisations, realistic 3D scenes and immersive environments through modelling, materials, lighting and cinematic composition.',
    },
    about: {
      type: String,
      default:
        'I am a 3D Artist and 3D Visualisation Artist with professional experience in 3D modelling, architectural visual tours, interior and exterior visualisations, and presentation-ready renders.',
    },
    aboutFocus: {
      type: String,
      default:
        'I aim to communicate design intent with believable materials, considered lighting, strong composition and attention to detail.',
    },
    skills: {
      type: [String],
      default: [
        'Blender',
        '3ds Max',
        'SketchUp',
        'Unreal Engine',
        'D5 Render',
        'Substance Painter',
        'Substance Sampler',
        'Gaea 2.0',
        'Photoshop',
        'Premiere Pro',
        'After Effects',
        '3D Modelling',
        'Texturing',
        'Lighting',
        'Environment Creation',
        'Keyframe Animation',
      ],
    },
    experience: {
      type: [
        {
          date: String,
          title: String,
          company: String,
          points: [String],
        },
      ],
      default: [
        {
          date: 'FEB 2025 — OCT 2026',
          title: '3D Generalist',
          company: 'Amora Media Production Pvt Ltd',
          points: [
            'Created 3D visual tours and interior / exterior visualisations for client presentations.',
            'Produced realistic renders and walkthroughs with attention to detail and accuracy.',
            'Focused on immersive quality and polished visual communication.',
          ],
        },
        {
          date: 'SEP 2023 — OCT 2024',
          title: 'Junior 3D Artist',
          company: 'Zealous Service',
          points: [
            'Optimised low-poly and high-poly models for e-commerce visualisation (Amazon and Target).',
            'Worked on texturing, lighting and rendering for realistic assets.',
            'Prepared AR / VR-ready models to quality and performance requirements.',
          ],
        },
      ],
    },
    education: {
      type: [
        {
          title: String,
          detail: String,
        },
      ],
      default: [
        { title: 'B.Sc. Advanced Animation', detail: 'Dr. M.G.R. Educational and Research Institute · 2023' },
        { title: 'HSC', detail: 'Lamech Matriculation Higher Secondary School · 2020' },
        { title: 'SSLC', detail: 'Sri Devi Matriculation School · 2018' },
      ],
    },
    process: {
      type: [
        {
          step: String,
          title: String,
          detail: String,
        },
      ],
      default: [
        { step: '01', title: 'Understand', detail: 'Review brief, references, drawings and design intent.' },
        { step: '02', title: 'Model', detail: 'Create or refine geometry and prepare scene assets.' },
        { step: '03', title: 'Develop', detail: 'Build materials, textures and realistic surface detail.' },
        { step: '04', title: 'Set the Scene', detail: 'Create the environment and supporting visual context.' },
        { step: '05', title: 'Light & Compose', detail: 'Establish mood, lighting and clear camera framing.' },
        { step: '06', title: 'Render & Polish', detail: 'Review, refine and prepare presentation-ready output.' },
      ],
    },
    email: { type: String, default: 'dammydinesh1@gmail.com' },
    phone: { type: String, default: '+91 7200204059' },
    location: { type: String, default: 'Maduravoyal, Chennai, India' },
    heroImage: { type: String, default: '' },
    aboutImage: { type: String, default: '/work/about-portrait.webp' },
  },
  { timestamps: true }
);

export default mongoose.model('SiteContent', siteContentSchema);
