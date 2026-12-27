import type { ImageMetadata } from "astro";
import type { Lang } from "../i18n/ui";
import luisPablo from "../assets/speakers/luis-pablo-alcala.png";
import alejandro from "../assets/speakers/alejandro-florean.png";
import erika from "../assets/speakers/erika-araujo.png";
import alfredo from "../assets/speakers/alfredo-yepez.png";
import bernardo from "../assets/speakers/bernardo-miretzky.png";
import ana from "../assets/speakers/ana-fernandez-aberturas.png";

// Perfil de cada speaker: cargo, organización, biografía, destacados y LinkedIn.
// Fuente: "BIOS_SPEAKERS_MASTER_CLASS_ES-EN - sitio" (versión para sitio web, entregada por el cliente).
// Las menciones a firmas de análisis y años de esas biografías están autorizadas una por una en
// scripts/verificar-copy.mjs (AUTORIZADOS); si cambia el texto, actualizar también esa lista.
// Si algún perfil vuelve a quedar con valores genéricos, poner PERFILES_PRELIMINARES en true:
// muestra el aviso "Perfil preliminar" y `npm run verificar` bloquea la publicación.
export const PERFILES_PRELIMINARES = false;

type Bilingue<T = string> = Record<Lang, T>;

export interface PerfilSpeaker {
   n: number;
   foto?: ImageMetadata;
   /** Iniciales del avatar cuando no hay foto (por defecto: primera letra del nombre y del último apellido). */
   iniciales?: string;
   organizacion?: string;
   cargo?: Partial<Bilingue>;
   bio?: Partial<Bilingue>;
   destacados?: Partial<Bilingue<string[]>>;
   linkedin?: string;
}

export const PERFILES: PerfilSpeaker[] = [
   {
      n: 1,
      foto: luisPablo,
      organizacion: "HPE",
      cargo: {
         es: "Gerente de Ventas de Canal, Soluciones de Virtualización y Datos · Latinoamérica y el Caribe, y Sur de Europa",
         en: "Channel Sales Manager, Virtualization & Data Solutions · Latin America & Caribbean and Southern Europe",
      },
      bio: {
         es: "Ejecutivo internacional de tecnología con más de 37 años en TI, 31 de ellos en HPE, donde ha liderado áreas de cómputo personal, impresión, servidores, almacenamiento, virtualización y datos. Hoy encabeza las ventas de canal de Virtualización y Soluciones de Datos para Latinoamérica, el Caribe y el Sur de Europa, junto a socios, proveedores de servicios e integradores.",
         en: "International technology executive with more than 37 years in IT, 31 of them at HPE, where he has led personal computing, printing, servers, storage, virtualization and data businesses. Today he leads Virtualization and Data Solutions channel sales for Latin America, the Caribbean and Southern Europe, working with partners, service providers and integrators.",
      },
      destacados: {
         es: [
            "31 años en HPE en roles de liderazgo en ventas, canal y marketing",
            "Ingeniero en Cibernética y Ciencias de la Computación (La Salle) y MBA en Marketing (Colorado Technical University)",
            "Estudios avanzados en IA y transformación digital con programas asociados a Columbia y Stanford",
            "Trilingüe (español, inglés y portugués); ponente en eventos y universidades de América",
         ],
         en: [
            "31 years at HPE in sales, channel and marketing leadership roles",
            "Degree in Cybernetic Engineering and Computer Science (La Salle) and MBA in Marketing (Colorado Technical University)",
            "Advanced AI and digital transformation studies through programs associated with Columbia and Stanford",
            "Trilingual (Spanish, English, Portuguese); speaker at events and universities across the Americas",
         ],
      },
      linkedin: "https://www.linkedin.com/in/luispabloalcala/",
   },
   {
      n: 2,
      foto: alejandro,
      organizacion: "IDC",
      cargo: { es: "Líder de Estrategia de IA y Datos", en: "AI & Data Strategy Leader" },
      bio: {
         es: "Líder en transformación digital, estrategia de IA y consultoría tecnológica. Asesora a proveedores de TIC y a empresas para alinear la tecnología con los objetivos de negocio, y hoy se enfoca en la economía de la IA: aplicar principios de FinOps para tomar decisiones de inversión en IA financieramente sólidas y estratégicamente defendibles.",
         en: "Leader in digital transformation, AI strategy and technology consulting. He advises ICT providers and enterprises on aligning technology with business goals, with a growing focus on the economics of AI: applying FinOps principles to make AI investment decisions that are financially sound and strategically defensible.",
      },
      destacados: {
         es: [
            "Economía de la IA y FinOps: inversión en IA con respaldo financiero y estratégico",
            "Analista de referencia del mercado de TI en América Latina en IDC",
            "Keynote en el IDC CIO Summit México 2026 y ponente en TD SYNNEX Inspire LAC 2025",
            "Traduce tendencias tecnológicas complejas en hojas de ruta claras",
         ],
         en: [
            "AI economics and FinOps: AI investment backed financially and strategically",
            "Leading IT market analyst for Latin America at IDC",
            "Keynote at IDC CIO Summit Mexico 2026 and speaker at TD SYNNEX Inspire LAC 2025",
            "Turns complex technology trends into clear roadmaps",
         ],
      },
      linkedin: "https://www.linkedin.com/in/alejandro-florean/",
   },
   {
      n: 3,
      foto: erika,
      organizacion: "HPE",
      cargo: {
         es: "Líder de Canales y Ecosistema para Latinoamérica y Sur de Europa",
         en: "Head of Latin America and Southern Europe Channels & Ecosystem",
      },
      bio: {
         es: "Líder con más de 20 años de experiencia en Recursos Humanos, Canales, Inside Sales, Estrategia y Planeación. Experta en transformación digital y en gestión de equipos multiculturales, promueve un liderazgo humanizado y compasivo basado en neurociencia. En HPE es responsable de Canales y Ecosistemas para Latinoamérica y el Sur de Europa, acompañando a los socios en su transición hacia el modelo de servicios para que sigan siendo relevantes en el mercado tecnológico.",
         en: "Leader with more than 20 years of experience in HR, Channels, Inside Sales, Strategy and Planning. An expert in digital transformation and multicultural team management, she advocates humanized, compassionate leadership grounded in neuroscience. At HPE she is responsible for Channels and Ecosystems for Latin America and Southern Europe, helping partners move to a services model so they stay relevant in the technology market.",
      },
      destacados: {
         es: [
            "Responsable del ecosistema de socios de HPE en Latinoamérica y Sur de Europa",
            "Reconocida en el HITEC 50 (2021 y 2022)",
            "Liderazgo humanizado basado en neurociencia",
            "Agenda de innovación para apoyar a clientes y socios en su transformación",
         ],
         en: [
            "Leads HPE’s partner ecosystem across Latin America and Southern Europe",
            "HITEC 50 honoree (2021 and 2022)",
            "Humanized leadership grounded in neuroscience",
            "Innovation agenda supporting customers and partners in their transformation",
         ],
      },
      linkedin: "https://www.linkedin.com/in/araujoerika/",
   },
   {
      n: 4,
      foto: alfredo,
      organizacion: "HPE",
      cargo: {
         es: "Vicepresidente Sénior y Director General, Latinoamérica y Sur de Europa · Presidente de HPE España",
         en: "Senior Vice President & Managing Director, Latin America & Southern Europe · President, HPE Spain",
      },
      bio: {
         es: "Responsable de todos los aspectos de HPE en Latinoamérica y el Sur de Europa, y Presidente y Director General de HPE España. Con más de 35 años en HP y HPE —desde su ingreso como ingeniero de servicios Unix en Venezuela en 1990— ha ocupado cargos de liderazgo en Brasil, México, MCA y el Grupo Enterprise de Latinoamérica. Es miembro del comité de ética de la compañía.",
         en: "Responsible for all aspects of HPE in Latin America and Southern Europe, and President and Managing Director of HPE Spain. With more than 35 years at HP and HPE, starting as a Unix Services Engineer in Venezuela in 1990, he has held leadership roles in Brazil, Mexico, MCA and the Latin America Enterprise Group. He is a member of the company’s ethics committee.",
      },
      destacados: {
         es: [
            "Más de 35 años en HP y HPE, desde ingeniero de servicios hasta liderar dos regiones",
            "Reconocido en el Winners Summit y el President’s Club de HPE; tres veces País del Año",
            "Seis años consecutivos en el HITEC 50 de profesionales hispanos de TI más influyentes",
            "Miembro del consejo de AmCham Spain",
         ],
         en: [
            "More than 35 years at HP and HPE, from services engineer to leading two regions",
            "Winners Summit and HPE President’s Club honoree; three-time Country of the Year",
            "Six consecutive years on the HITEC 50 list of most influential Hispanic IT professionals",
            "Board member of AmCham Spain",
         ],
      },
      linkedin: "https://www.linkedin.com/in/alfredo-yepez/",
   },
   {
      n: 5,
      foto: ana,
      iniciales: "AF",
      organizacion: "HPE",
      cargo: {
         es: "Líder de Ventas y de la Unidad de Negocio de Storage & Data Solutions para Latinoamérica y Sur de Europa",
         en: "Latin America & Southern Europe Storage & Data Solutions Sales and Business Unit Leader",
      },
      bio: {
         es: "Ejecutiva sénior de tecnología con más de 28 años de experiencia en consultoría, transformación de negocio y venta de soluciones de TI. Desde 2022 dirige la estrategia, la ejecución y el crecimiento del negocio de Storage, Data Solutions y Data Protection de HPE en Latinoamérica y el Sur de Europa, ayudando a las organizaciones a acelerar su transformación basada en datos e impulsada por IA.",
         en: "Senior technology executive with more than 28 years of experience in consulting, business transformation and the sale of IT solutions. Since 2022 she has led the strategy, execution and growth of HPE’s Storage, Data Solutions and Data Protection business across Latin America and Southern Europe, helping organizations accelerate their data-first and AI-driven transformation.",
      },
      destacados: {
         es: [
            "Más de 28 años en la industria de TI, desde 1998 en HP/HPE",
            "Lidera el negocio de Storage, Data Solutions y Data Protection de HPE en dos regiones",
            "HPE es #1 en All Flash Array (SAN) en España por cuatro trimestres consecutivos y en Portugal por seis (IDC, CQ4 FY25)",
            "HPE fue elegida Storage Vendor of the Year e Infrastructure & Data Center Vendor of the Year en los Channel Awards España 2026, con el voto de más de 1,500 partners",
            "Fue Directora de Ventas de HPE España y Head of Security Business",
         ],
         en: [
            "More than 28 years in the IT industry, starting at HP in 1998",
            "Leads HPE’s Storage, Data Solutions and Data Protection business across two regions",
            "HPE is #1 in All Flash Array (SAN) in Spain for four consecutive quarters and in Portugal for six (IDC, CQ4 FY25)",
            "HPE was named Storage Vendor of the Year and Infrastructure & Data Center Vendor of the Year at the 2026 Channel Awards in Spain, voted by more than 1,500 partners",
            "Former Sales Manager for HPE Spain and Head of Security Business",
         ],
      },
      linkedin: "https://www.linkedin.com/in/anafernandezaberturas-saleshpe/",
   },
   {
      n: 6,
      foto: bernardo,
      organizacion: "HPE",
      cargo: {
         es: "Director, Canal Global de Almacenamiento y Servicios de Datos",
         en: "Director, WW Channel Storage & Data Services",
      },
      bio: {
         es: "Líder con amplia trayectoria en los mercados de hardware, software y servicios: automatización y orquestación de centros de datos, transformación de aplicaciones y modelos de nube privada, híbrida, administrada y pública. Su experiencia abarca centros de datos corporativos, proyectos de TI para gobierno, big data, IA y HPC, y el mercado latinoamericano. Su propósito: ofrecer experiencias digitales que liberen el potencial de las personas.",
         en: "Leader with a broad track record across hardware, software and services markets: data center automation and orchestration, application transformation, and private, hybrid, managed and public cloud models. His experience spans corporate data centers, government IT projects, big data, AI and HPC, and the Latin American market. His purpose: offering digital experiences that unlock people’s full potential.",
      },
      destacados: {
         es: [
            "Experiencia en nube (IaaS, PaaS, SaaS, XaaS), centros de datos, big data, IA y HPC",
            "Proyectos de TI para gobierno y trabajo con OEM locales y multinacionales",
            "Conocimiento profundo del mercado LATAM",
            "Ponente en la sesión general del HPE Partner Growth Summit",
         ],
         en: [
            "Experience in cloud (IaaS, PaaS, SaaS, XaaS), data centers, big data, AI and HPC",
            "Government IT projects and work with local and multinational OEMs",
            "Deep knowledge of the LATAM market",
            "Speaker at the HPE Partner Growth Summit general session",
         ],
      },
      linkedin: "https://www.linkedin.com/in/bernardo-miretzky-00b5bb10/",
   },
];
