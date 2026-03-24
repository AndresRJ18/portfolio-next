export type Lang = 'es' | 'en'

export type Bilingual = { es: string; en: string }

export const content = {
  nav: {
    home: { es: 'Inicio', en: 'Home' },
    about: { es: 'Sobre mí', en: 'About' },
    skills: { es: 'Habilidades', en: 'Skills' },
    projects: { es: 'Proyectos', en: 'Projects' },
    contact: { es: 'Contacto', en: 'Contact' },
  },
  hero: {
    badge: { es: 'Disponible para Oportunidades', en: 'Available for Opportunities' },
    greeting: { es: 'Hola, soy', en: "Hi, I'm" },
    name: 'Andrés Rodas',
    role: { es: 'Estudiante de Ingeniería Informática', en: 'Informatics Engineering Student' },
    focus: { es: 'Entusiasta de Cloud & IA', en: 'Cloud & AI Enthusiast' },
    description: {
      es: 'Estudiante de Ingeniería Informática que ya lleva sistemas a producción. Diseño infraestructura cloud, modelos ML y agentes de IA — todo mientras todavía curso la carrera en la UPCH.',
      en: 'Informatics Engineering student already shipping systems to production. I design cloud infrastructure, ML models, and AI agents — all while still finishing my degree at UPCH.',
    },
    downloadCV: { es: 'Descargar CV', en: 'Download CV' },
  },
  about: {
    label: { es: 'Conóceme', en: 'Get to know me' },
    title: { es: 'Sobre Mí', en: 'About Me' },
    p1: {
      es: 'Apasionado por la computación en la nube y el machine learning. Enfocado en infraestructura AWS, sistemas distribuidos y proyectos de ingeniería aplicada que transforman conceptos teóricos en soluciones tangibles.',
      en: 'Passionate about cloud computing and machine learning. Focused on AWS infrastructure, distributed systems, and applied engineering projects that transform theoretical concepts into tangible solutions.',
    },
    p2: {
      es: 'Diseño y despliego sistemas cloud-native con AWS Lambda, ECS Fargate y API Gateway — aprovisionados con Terraform y entregados vía GitHub Actions CI/CD. En Azure trabajo con Functions, Static Web Apps y el ecosistema de Azure OpenAI.',
      en: 'I design and deploy cloud-native systems with AWS Lambda, ECS Fargate, and API Gateway — provisioned with Terraform and delivered via GitHub Actions CI/CD. On Azure I work with Functions, Static Web Apps, and the Azure OpenAI ecosystem.',
    },
    p3: {
      es: 'He construido productos con IA integrando Amazon Nova, AWS Rekognition, Azure Speech SDK y GPT-4o-mini — y he competido en hackathons como Amazon Nova Hackathon, GitLab Duo Hackathon y Azure AI Dev Days 2026.',
      en: "I've shipped AI-powered products integrating Amazon Nova, AWS Rekognition, Azure Speech SDK, and GPT-4o-mini — and competed in hackathons like the Amazon Nova Hackathon, GitLab Duo Hackathon, and Azure AI Dev Days 2026.",
    },
    stat1Value: '2+',
    stat1Label: { es: 'Años en Cloud', en: 'Years in Cloud' },
    stat2Value: '+10',
    stat2Label: { es: 'Proyectos Entregados', en: 'Projects Shipped' },
  },
  skills: {
    label: { es: 'Lo que sé', en: 'What I know' },
    title: { es: 'Experiencia Técnica', en: 'Technical Expertise' },
  },
  projects: {
    label: { es: 'Mi trabajo', en: 'My work' },
    title: { es: 'Proyectos Destacados', en: 'Featured Projects' },
  },
  contact: {
    label: { es: 'Ponte en contacto', en: 'Get in touch' },
    title: { es: 'Contáctame', en: "Let's Talk" },
    text: {
      es: 'Siempre estoy abierto a discutir nuevos proyectos, oportunidades o colaboraciones. ¡No dudes en contactarme!',
      en: "I'm always open to discussing new projects, opportunities, or collaborations. Feel free to reach out!",
    },
    emailLabel: { es: 'Correo', en: 'Email' },
    copiedToast: { es: '¡Email copiado!', en: 'Email copied!' },
  },
  footer: {
    tagline: { es: 'Construyendo el futuro con cloud & ML', en: 'Building the future with cloud & ML' },
    rights: { es: 'Todos los derechos reservados.', en: 'All rights reserved.' },
    hosted: { es: 'Alojado en Vercel', en: 'Hosted on Vercel' },
  },
}

export interface SkillData {
  icon: string
  title: Bilingual
  description: Bilingual
  tags: string[]
}

export const skills: SkillData[] = [
  {
    icon: 'fa-cloud',
    title: { es: 'Plataformas Cloud (AWS & Azure)', en: 'Cloud Platforms (AWS & Azure)' },
    description: {
      es: 'Despliegues multi-cloud diseñados para resiliencia, seguridad de menor privilegio y arquitecturas optimizadas en costo.',
      en: 'Multi-cloud deployments designed for resilience, least-privilege security, and cost-optimized architectures.',
    },
    tags: ['AWS (EC2, S3, IAM, VPC)', 'AWS Lambda & ECS Fargate', 'Azure Functions', 'Azure Static Web Apps', 'GitHub Actions CI/CD'],
  },
  {
    icon: 'fa-project-diagram',
    title: { es: 'Serverless & Arquitectura Cloud', en: 'Serverless & Cloud Architecture' },
    description: {
      es: 'Descomponer problemas en funciones desacopladas que reaccionan a eventos — sin servidores que gestionar, escala bajo demanda.',
      en: 'Decomposing problems into decoupled functions that react to events — no servers to manage, scales on demand.',
    },
    tags: ['Lambda', 'S3 Triggers', 'API Gateway', 'ECS Fargate', 'Event-Driven Design'],
  },
  {
    icon: 'fa-network-wired',
    title: { es: 'Fundamentos de Redes (Orientado a DevOps)', en: 'Networking Fundamentals (DevOps-Oriented)' },
    description: {
      es: 'Entender cómo fluye el tráfico — diseño de VPC, límites de seguridad y patrones de enrutamiento resiliente para entornos cloud.',
      en: 'Understanding how traffic flows — VPC design, security boundaries, and resilient routing patterns for cloud environments.',
    },
    tags: ['TCP/IP & DNS', 'HTTP/HTTPS', 'Subnets & Routing', 'Security Groups', 'Load Balancing'],
  },
  {
    icon: 'fa-brain',
    title: { es: 'IA & Machine Learning', en: 'AI & Machine Learning' },
    description: {
      es: 'Integrar servicios de IA administrados en productos reales, respaldado por fundamentos sólidos de ML clásico.',
      en: 'Integrating managed AI services into real products, backed by solid classical ML foundations.',
    },
    tags: ['AWS Rekognition', 'Azure OpenAI (GPT-4o-mini)', 'Azure Speech SDK', 'Amazon Polly', 'ML Fundamentals'],
  },
  {
    icon: 'fa-microchip',
    title: { es: 'IoT & Proyectos Hardware', en: 'IoT & Hardware Projects' },
    description: {
      es: 'Conectar el mundo físico y el digital — leer datos del mundo real, procesarlos en el dispositivo y actuar sobre ellos.',
      en: 'Bridging the physical and digital worlds — reading real-world data, processing it on-device, and acting on it.',
    },
    tags: ['Arduino', 'Optical Sensors', 'Spectral Analysis', 'Embedded Systems'],
  },
  {
    icon: 'fa-code',
    title: { es: 'Ingeniería de Software & IaC', en: 'Software Engineering & IaC' },
    description: {
      es: 'Escribir código limpio, aprovisionar infraestructura como código y entregar servicios containerizados — el ciclo completo de entrega.',
      en: 'Writing clean code, provisioning infra as code, and shipping containerized services — the full delivery cycle.',
    },
    tags: ['Python', 'Terraform (IaC)', 'FastAPI', 'Docker', 'Linux', 'Git / GitHub', 'React'],
  },
]

export interface ProjectLink {
  github?: string
  gitlab?: string
  demo?: string
  aws?: string
}

export interface ProjectData {
  id: string
  title: string
  bannerClass: string
  previewImg: string
  gifSrc: string
  hackathon?: string
  subtitle: Bilingual
  description: Bilingual
  tags: string[]
  links: ProjectLink
}

export const projects: ProjectData[] = [
  {
    id: 'nova',
    title: 'NovA AI',
    bannerClass: 'banner-nova',
    previewImg: '/assets/img/nova.png',
    gifSrc: '/assets/img/nova.gif',
    hackathon: 'Amazon Nova Hackathon',
    subtitle: {
      es: 'Coach de Entrevistas Técnicas Bilingüe para Ingenieros Cloud, DevOps y ML',
      en: 'Bilingual Mock Interview Coach for Cloud, DevOps & ML Engineers',
    },
    description: {
      es: 'Plataforma de entrevistas simuladas con IA sobre Nova 2 Lite y Nova Sonic. Dificultad adaptativa, FastAPI en App Runner, Cognito OAuth, DynamoDB y reportes PDF.',
      en: 'AI-powered mock interview platform built on Amazon Nova 2 Lite and Nova Sonic. Adaptive difficulty, FastAPI on App Runner, Cognito OAuth, DynamoDB, and PDF reports.',
    },
    tags: ['Nova 2 Lite', 'Nova Sonic', 'App Runner', 'DynamoDB', 'Cognito', 'FastAPI'],
    links: { github: 'https://github.com/AndresRJ18/nova-ai', aws: 'https://community.aws/content/nova-sonic' },
  },
  {
    id: 'issue2secure',
    title: 'Issue2Secure',
    bannerClass: 'banner-issue2secure',
    previewImg: '/assets/img/gitlab.png',
    gifSrc: '/assets/img/gitlab.gif',
    hackathon: 'GitLab Hackathon',
    subtitle: {
      es: 'Agente de Seguridad IA · GitLab Duo Hackathon',
      en: 'AI Security Agent · GitLab Duo Hackathon',
    },
    description: {
      es: 'Agente GitLab Duo que analiza issues de seguridad y genera fixes automáticamente. Claude AI analiza el contexto, propone parches y abre MRs automáticamente.',
      en: 'GitLab Duo Agent that reads security issues and auto-generates fixes. Claude AI analyzes vulnerability context, proposes patches, and opens MRs automatically.',
    },
    tags: ['GitLab Duo Agents', 'Claude AI', 'FastAPI', 'PostgreSQL', 'Python'],
    links: { gitlab: 'https://gitlab.com/AndresRJ18/issue2secure' },
  },
  {
    id: 'acs',
    title: 'ACS',
    bannerClass: 'banner-acs',
    previewImg: '/assets/img/style.png',
    gifSrc: '/assets/img/style.gif?v=2',
    subtitle: {
      es: 'Fashion Finder con Visión por Computadora en AWS',
      en: 'Fashion Finder with Computer Vision on AWS',
    },
    description: {
      es: 'Sube una foto → Rekognition detecta la prenda → ACS muestra dónde comprarla. Backend serverless (Lambda + API Gateway + S3) en Terraform. Frontend React 18.',
      en: 'Upload a photo → Rekognition detects the garment → ACS shows where to buy it. Serverless backend (Lambda + API Gateway + S3) provisioned with Terraform. React 18 frontend.',
    },
    tags: ['AWS Rekognition', 'Lambda', 'Terraform', 'React 18', 'API Gateway', 'S3'],
    links: { github: 'https://github.com/AndresRJ18/stylematch', demo: 'https://acstylematch.vercel.app/' },
  },
  {
    id: 'azurely',
    title: 'Azurely',
    bannerClass: 'banner-azurely',
    previewImg: '/assets/img/azurely.png',
    gifSrc: '/assets/img/azurely.gif',
    hackathon: 'Hackathon',
    subtitle: {
      es: 'Resumen de Reuniones con IA · Azure AI Dev Days 2026',
      en: 'AI Meeting Summarizer · Azure AI Dev Days 2026',
    },
    description: {
      es: 'Sube audio → obtén transcripción + resumen + action items en segundos. Azure Speech SDK para STT, Azure OpenAI (GPT-4o-mini) para análisis. Backend FastAPI con chunk processing.',
      en: 'Upload audio → get transcription + summary + action items in seconds. Azure Speech SDK for STT, Azure OpenAI (GPT-4o-mini) for analysis. FastAPI backend with chunk processing.',
    },
    tags: ['Azure Speech SDK', 'Azure OpenAI', 'GPT-4o-mini', 'FastAPI', 'Python 3.13'],
    links: { github: 'https://github.com/AndresRJ18/Azurely', demo: 'https://white-plant-010c18c0f.6.azurestaticapps.net/' },
  },
]
