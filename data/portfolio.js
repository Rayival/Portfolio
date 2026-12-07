// data/portfolio.js

export const profile = {
  name: 'Rayival Dede Saputra',
  moniker: 'Valdes',
  status: 'Available for collaborations & projects',
  headline: 'Building clean web experiences, interactive worlds, and tech stories.',
  subheadline:
    'Informatics Engineering student & web developer based in Tasikmalaya blending clean interfaces with purposeful digital products.',
  location: 'Tasikmalaya, Indonesia',
  photoReal: '/ival1.jpg',
  photoAvatar: '/ava-valdes.png',
}

export const heroStats = [
  { label: 'Shipped Projects', target: 8, suffix: '+' },
  { label: 'Years Coding', target: 4, suffix: '+' },
  { label: 'Certifications', target: 12, suffix: '' },
]

export const heroSkills = [
  { name: 'Vue.js', icon: 'logos:vue' },
  { name: 'Nuxt', icon: 'logos:nuxt-icon' },
  { name: 'JavaScript', icon: 'logos:javascript' },
  { name: 'Laravel', icon: 'logos:laravel' },
  { name: 'Tailwind CSS', icon: 'logos:tailwindcss-icon' },
  { name: 'React', icon: 'logos:react' },
  { name: 'Figma', icon: 'logos:figma' },
  { name: 'Roblox Studio', icon: 'simple-icons:roblox' },
]

export const techStack = [
  'Vue.js',
  'Nuxt',
  'JavaScript',
  'Laravel',
  'Tailwind CSS',
  'Git & GitHub',
  'Figma',
  'Roblox Studio',
]

export const roles = [
  {
    icon: 'lucide:layout-template',
    name: 'Web Developer',
    desc: 'Crafting responsive interfaces and scalable web apps with Vue, Nuxt, Laravel & Tailwind.',
  },
  {
    icon: 'lucide:gamepad-2',
    name: 'Roblox Developer',
    desc: 'Designing interactive virtual environments, gameplay loops, and custom systems in Lua.',
  },
  {
    icon: 'lucide:video',
    name: 'Content Creator',
    desc: 'Sharing programming concepts, student dev life, and AI experiments on TikTok & YouTube.',
  },
]

export const education = [
  {
    level: 'University',
    school: 'Universitas Perjuangan Tasikmalaya',
    major: 'Informatics Engineering',
    year: '2025 – Present',
    logo: '/schools/unper.png',
  },
  {
    level: 'Vocational High School',
    school: 'SMKN 4 Tasikmalaya',
    major: 'Software & Game Development (PPLG)',
    year: '2022 – 2025',
    logo: '/schools/smkn4.png',
  },
  {
    level: 'Junior High',
    school: 'SMPN 11 Tasikmalaya',
    major: null,
    year: '2019 – 2022',
    logo: '/schools/smpn.png',
  },
  {
    level: 'Elementary',
    school: 'SDN Pahlawan Tasikmalaya',
    major: null,
    year: '2013 – 2019',
    logo: '/schools/sdn.png',
  },
]

export const projects = [
  {
    title: 'Valdes Store',
    category: 'Digital Studio',
    featured: true,
    year: '2026',
    description:
      'A digital studio based in Tasikmalaya designing clean websites, interfaces, and custom digital systems for businesses, organizations, and individuals.',
    link: 'https://valdesstore.vercel.app/',
    stack: ['Vue', 'Tailwind CSS', 'UI/UX', 'Bilingual ID/EN'],
    image: '/valdesstore.png',
  },
  {
    title: 'VΛLDEX',
    category: 'Creative Tool',
    featured: true,
    year: '2026',
    description:
      'A web-based digital photo booth engineered for real-time capture, smart frame composition, and instant high-res export.',
    link: 'https://valdx.vercel.app/',
    stack: ['Vue', 'Tailwind CSS', 'Vercel'],
    image: '/valdex.png',
  },
  {
    title: 'V4TAS',
    category: 'Game / Roblox',
    featured: true,
    year: '2025',
    description:
      'An interactive 3D Roblox simulation recreating SMKN 4 Tasikmalaya — turning a real campus into an explorable virtual experience.',
    link: 'https://www.roblox.com/games/139533647854536/V4TAS',
    stack: ['Roblox Studio', 'Lua', 'Level Design'],
    image: '/roblox.png',
  },
  {
    title: 'TI-B 2025 Portal',
    category: 'Web App',
    featured: true,
    year: '2026',
    description:
      'Digital class ecosystem for Informatics Engineering Class B 2025 featuring a student directory, leadership structure, and shared gallery.',
    link: 'https://ti-b.vercel.app/',
    stack: ['Vue', 'Tailwind CSS', 'Vercel'],
    image: '/tib.png',
  },
  {
    title: 'MindTrack AI',
    category: 'AI & Web App',
    featured: false,
    year: '2026',
    description:
      'An emotionally intelligent AI companion designed to help students navigate burnout, overthinking, and academic stress. Built for #JuaraVibeCoding Indonesia.',
    link: 'https://mindtrackai.vercel.app/',
    stack: ['React', 'Tailwind CSS', 'Gemini AI', 'Cloud Run'],
    image: '/mindtrack.png',
  },
  {
    title: 'Perpus Digital',
    category: 'Web App',
    featured: false,
    year: '2025',
    description:
      'Clean digital library management system for catalog browsing, book tracking, and streamlined reading access.',
    link: 'https://perpus-digital-valzzz.vercel.app/',
    stack: ['Vue', 'Bootstrap'],
    image: '/Perpus.png',
  },
  {
    title: 'AgroKulit',
    category: 'Company Profile',
    featured: false,
    year: '2025',
    description:
      'Collaborative company profile website presenting product catalogs and brand identity with a clean modern layout.',
    link: 'https://agro-kulit.vercel.app/',
    stack: ['Vue', 'Team Collaboration'],
    image: '/agro.png',
  },
  {
    title: 'SMKN 4 Tasikmalaya Profile',
    category: 'Web App',
    featured: false,
    year: '2025',
    description:
      'Official-style school profile showcasing academic majors, campus facilities, and student achievements.',
    link: 'https://ukk-2025-ival.vercel.app/',
    stack: ['Vue', 'Bootstrap'],
    image: '/profil.png',
  },
]

export const creativeContents = [
  {
    platform: 'TikTok',
    category: 'Education',
    icon: 'ic:baseline-tiktok',
    handle: '@ryvlzz',
    duration: 'Reels',
    title: 'Algoritma & Struktur Data',
    description:
      'Edukasi konsep penting pemrograman: Stack, Queue, LIFO, FIFO, Binary Tree, hingga kompleksitas logika dasar dengan visual yang mudah dipahami.',
    link: 'https://www.tiktok.com/@ryvlzz/video/7666803352516168978',
    image: '/content/overlay1.jpg',
  },
  {
    platform: 'TikTok',
    category: 'AI & Showcase',
    icon: 'ic:baseline-tiktok',
    handle: '@ryvlzz',
    duration: 'Reels',
    title: 'Google Student Ambassador Showcase',
    description:
      'Eksperimen dan pembuatan prototipe interaktif menggunakan Gemini Canvas saat proses seleksi program Google Student Ambassador.',
    link: 'https://www.tiktok.com/@ryvlzz/video/7680379403720871175',
    image: '/content/overlay2.jpg',
  },
  {
    platform: 'TikTok',
    category: 'Tech Mindset',
    icon: 'ic:baseline-tiktok',
    handle: '@ryvlzz',
    duration: 'Reels',
    title: 'Perspective: Mindset Belajar Coding',
    description:
      'Cerita perjalanan dari PPLG SMK ke Teknik Informatika UNPER — membahas kenapa coding bukan soal hafalan sintaks, tapi pola pikir problem solving.',
    link: 'https://www.tiktok.com/@ryvlzz/video/7633400034188365063',
    image: '/content/overlay3.jpg',
  },
]

export const certifications = [
  {
    category: 'Google for Education',
    featured: true,
    title: 'Pendidik Tersertifikasi Gemini',
    issuer: 'Google for Education',
    issued: 'Des 2026',
    validUntil: 'Des 2029',
    credentialId: '202238150',
    description:
      'Menunjukkan pengetahuan, keterampilan, dan kompetensi dasar yang diperlukan untuk menggunakan AI Google di lingkungan pendidikan.',
    skills: ['Google AI for Education', 'Gemini AI', 'Digital Pedagogy'],
    image: '/certificates/pendidik-gemini.webp',
    link: 'https://edu.google.accredible.com/2f8a8755-7848-4edd-a0f2-98bfba98ae0f',
  },
  {
    category: 'Google for Education',
    featured: true,
    title: 'Pengajar Tersertifikasi Gemini',
    issuer: 'Google for Education',
    issued: 'Des 2026',
    validUntil: 'Des 2029',
    credentialId: '202240471',
    description:
      'Menunjukkan pengetahuan, keterampilan, dan kompetensi dasar yang diperlukan untuk menggunakan AI Google di lingkungan pendidikan tinggi.',
    skills: ['Higher Education AI', 'Gemini AI', 'Google Workspace'],
    image: '/certificates/pengajar-gemini.webp',
    link: 'https://edu.google.accredible.com/1e819437-3c8f-4f9e-8afa-754a6232a2ad',
  },
  {
    category: 'Google for Education',
    featured: true,
    title: 'Penilaian Keterampilan Pelatih',
    issuer: 'Google for Education',
    issued: 'Des 2026',
    validUntil: 'Des 2029',
    credentialId: '202238842',
    description:
      'Sertifikat pencapaian yang menunjukkan pengetahuan dan keterampilan untuk memberikan pelatihan penggunaan alat-alat Google for Education di sekolah.',
    skills: ['Google for Education Trainer', 'EdTech Training', 'Google Workspace'],
    image: '/certificates/keterampilan-pelatih.webp',
    link: 'https://edu.google.accredible.com/e305e4f9-e28e-4371-90fe-2f9ff288ea0e',
  },
  {
    category: 'Google for Education',
    featured: true,
    title: 'Gemini Certified University Student',
    issuer: 'Google for Education',
    issued: 'Apr 2026',
    validUntil: 'Apr 2029',
    credentialId: '179126994',
    description:
      'Certified in foundational Artificial Intelligence knowledge and practical workflows using Google AI tools in academic and development environments.',
    skills: ['Google AI Tools', 'Generative AI', 'AI Foundations'],
    image: '/certificates/gemini.jpg',
    link: 'https://edu.google.accredible.com/a3b0eb86-f648-4fde-8a39-6058d3551431',
  },
  {
    category: 'Google Cloud & AI',
    featured: false,
    title: 'The Basics of Google Cloud Compute',
    issuer: 'Google',
    issued: 'Nov 2026',
    validUntil: null,
    credentialId: '29810434',
    description:
      'Hands-on cloud infrastructure training covering virtual machines, compute services, and core cloud architecture on Google Cloud.',
    skills: ['Google Cloud Platform (GCP)', 'Google App Engine', 'Cloud Compute'],
    image: '/certificates/basicGCC.png',
    link: '#',
  },
  {
    category: 'Google Cloud & AI',
    featured: false,
    title: 'Create Your First Gemini Enterprise Application',
    issuer: 'Google',
    issued: 'Nov 2026',
    validUntil: null,
    credentialId: '29771445',
    description:
      'Practical implementation of enterprise-grade generative AI applications powered by Gemini models on Google Cloud.',
    skills: ['Google Cloud Platform (GCP)', 'Artificial Intelligence (AI)', 'Gemini Enterprise'],
    image: '/certificates/firstGemini.png',
    link: '#',
  },
  {
    category: 'National Competency',
    featured: false,
    title: 'Certification of Competence — Junior Web Developer',
    issuer: 'Badan Nasional Sertifikasi Profesi (BNSP)',
    issued: 'Jan 2025',
    validUntil: 'Jan 2028',
    credentialId: '58200 2513 4 0017052 2025',
    description:
      'Official Certificate of Competence in Programming and Software Development, certifying practical skills in web development, programming fundamentals, and software development processes.',
    skills: ['Web Development', 'Programming Fundamentals', 'Software Development'],
    image: '/certificates/bnsp-webdev.png',
    link: 'https://drive.google.com/file/d/1CdI4l_mwP1xUq4DijvA5pKhK-q44rEEO/view',
  },
  {
    category: 'Programming',
    featured: false,
    title: 'Python Programming',
    issuer: 'Kaggle',
    issued: 'Nov 2026',
    validUntil: null,
    credentialId: null,
    description:
      'Menyelesaikan kursus pemrograman Python di Kaggle yang mencakup dasar-dasar sintaks Python, fungsi, tipe data, kondisi, kerja dengan pustaka (libraries), dan manipulasi data dasar.',
    skills: ['Python', 'Data Manipulation', 'Programming Logic'],
    image: '/certificates/python.png',
    link: '#',
  },
  {
    category: 'Dicoding Academy',
    featured: false,
    title: 'Spec-Driven Development dengan Kiro',
    issuer: 'Dicoding Indonesia',
    issued: 'Jun 2026',
    validUntil: 'Jun 2029',
    credentialId: '07Z67668MPQR',
    description:
      'Structured software engineering methodology leveraging specification-driven workflows and AI-assisted development with Kiro.',
    skills: ['Spec-Driven Development', 'AI-Assisted Development', 'Kiro'],
    image: '/certificates/kiro.jpg',
    link: 'https://www.dicoding.com/certificates/07Z67668MPQR',
  },
  {
    category: 'Dicoding Academy',
    featured: false,
    title: 'Belajar Penggunaan Generative AI',
    issuer: 'Dicoding Indonesia',
    issued: 'Mei 2026',
    validUntil: 'Mei 2029',
    credentialId: '2VX30L1MNXYQ',
    description:
      'Practical mastery of Generative AI workflows, prompt engineering, and integration into modern web development.',
    skills: ['Generative AI for Web Developers', 'Prompt Engineering'],
    image: '/certificates/genAi.jpg',
    link: 'https://www.dicoding.com/certificates/2VX30L1MNXYQ',
  },
  {
    category: 'Dicoding Academy',
    featured: false,
    title: 'AI Praktis untuk Produktivitas',
    issuer: 'Dicoding Indonesia',
    issued: 'Mei 2026',
    validUntil: 'Mei 2029',
    credentialId: 'RVZK0MVQMZD5',
    description:
      'Applying practical AI tools to accelerate research, technical documentation, and everyday software engineering workflows.',
    skills: ['Generative AI for Web Developers', 'AI Productivity'],
    image: '/certificates/aiProduktiv.jpg',
    link: 'https://www.dicoding.com/certificates/RVZK0MVQMZD5',
  },
  {
    category: 'Dicoding Academy',
    featured: false,
    title: 'Belajar Dasar AI',
    issuer: 'Dicoding Indonesia',
    issued: 'Okt 2025',
    validUntil: 'Okt 2028',
    credentialId: 'N9ZO2OK1RPG5',
    description:
      'Fundamental understanding of Artificial Intelligence concepts, machine learning principles, and real-world use cases.',
    skills: ['Generative AI for Web Developers', 'Artificial Intelligence (AI)'],
    image: '/certificates/dicoding-ai.png',
    link: 'https://www.dicoding.com/certificates/N9ZO2OK1RPG5',
  },
]

export const socials = [
  {
    label: 'GitHub',
    handle: 'github.com/Rayival',
    href: 'https://github.com/Rayival',
    icon: 'mdi:github',
  },
  {
    label: 'LinkedIn',
    handle: 'Rayival Dede Saputra',
    href: 'https://linkedin.com/in/rayival-dede-saputra-3a06892b3/',
    icon: 'mdi:linkedin',
  },
  {
    label: 'Instagram',
    handle: '@rayivaldedesaputra_',
    href: 'https://instagram.com/rayivaldedesaputra_',
    icon: 'mdi:instagram',
  },
  {
    label: 'TikTok',
    handle: '@ryvlzz',
    href: 'https://tiktok.com/@ryvlzz',
    icon: 'ic:baseline-tiktok',
  },
  {
    label: 'YouTube',
    handle: '@rayivaldedesaputra',
    href: 'https://youtube.com/@rayivaldedesaputra',
    icon: 'mdi:youtube',
  },
  {
    label: 'Email',
    handle: 'dederayival19@gmail.com',
    href: 'mailto:dederayival19@gmail.com',
    icon: 'mdi:email-outline',
  },
]