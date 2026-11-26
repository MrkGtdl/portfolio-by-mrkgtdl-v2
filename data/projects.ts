export type Project = {
  number: string;
  slug: string;
  title: string;
  category: string;
  year: string;
  description: string;
  overview: string;
  role: string;
  timeline: string;
  stack: string[];
  features: string[];

  // Optional project images. Use paths relative to /public.
  // Example: "/images/projects/certus/thumbnail.webp"
  thumbnail?: string;
  coverImage?: string;
  gallery?: string[];

  // Optional case-study sections for the project detail page.
  problem?: string;
  solution?: string;
  frontendResponsibilities?: string[];
  backendResponsibilities?: string[];
  technicalImplementation?: string;
  challenges?: string[];

  variant:
    | "vendor"
    | "certus"
    | "friday-planner"
    | "pepsi"
    | "hris"
    | "hertz"
    | "medisync"
    | "arcreatives"
    | "smilecare"
    | "novatech";
  theme: "dark" | "light";
};

export const projects: Project[] = [
    {
    number: "01",
    slug: "vendor-accreditation",
    title: "Vendor Accreditation Portal",
    category: "Web Experience",
    year: "2026",

    // Add image files under public/images/projects/certus/
    thumbnail: "/images/confidential-logo.jpg",
    coverImage: "/images/confidential-logo.jpg",
    // gallery: [
    //   "/images/projects/certus/dashboard.webp",
    //   "/images/projects/certus/validation.webp",
    // ],

    
    overview:
      "The platform streamlines vendor onboarding by allowing companies to register new suppliers, submit required information and documents, and manage the review and approval process. It provides a centralized workflow for verifying vendor details, tracking application statuses, and maintaining up-to-date supplier records. By replacing manual email communication and spreadsheet-based tracking, it helps ensure a more organized and transparent vendor management process.",

    problem:
      "Managing new vendor registrations often involves scattered email conversations, manual document collection, spreadsheet tracking, and inconsistent approval processes. These challenges make it difficult to monitor application progress, verify supplier information, and maintain accurate vendor records.",

    solution:
      "The system brings vendor registration, document submission, information review, approval workflows, and supplier record management into one centralized platform. It allows companies to track onboarding progress, review vendor details, manage approval decisions, and keep supplier information updated.",

    technicalImplementation:
      "The project uses [Technology Stack] for the application interface, backend services, API development, and data storage.",

    description:
      "A vendor onboarding and management platform that simplifies how companies register, verify, approve, and manage their suppliers. It replaces disconnected email threads and spreadsheets with a centralized workflow, helping businesses improve visibility, streamline approval processes, and maintain accurate vendor information.",
    role: "Lead Developer",
    timeline: "2026",

    stack: [
      "RedwoodJS",
      "React",
      "GraphQL",
      "TypeScript",
      "Tailwind CSS",
      "Postgres",
    ],

    features: [
      "Responsive interface across desktop, tablet, and mobile",
      "Reusable component-based architecture",
      "Smooth interaction and scroll-based motion",
      "Structured content hierarchy",
      "Performance-conscious frontend implementation",
    ],

    variant: "vendor",
    theme: "dark",
  },

  {
    number: "02",
    slug: "certus",
    title: "CERTUS",
    category: "Web Experience",
    year: "2026",

    // Add image files under public/images/projects/certus/
    thumbnail: "/images/confidential-logo.jpg",
    coverImage: "/images/confidential-logo.jpg",
    // gallery: [
    //   "/images/projects/certus/dashboard.webp",
    //   "/images/projects/certus/validation.webp",
    // ],

    overview:
      "Certus simplifies SAP data migration by allowing users to upload existing spreadsheet data and automatically map its columns to the required SAP fields. It provides data cleaning and transformation capabilities, including code conversion and missing value handling, while performing validation checks for required fields, duplicates, field lengths, and invalid values. Errors are highlighted directly in the original spreadsheet, making it easier to identify and resolve data issues. Once all validations are passed, users can generate a clean, SAP-ready file for import.",

    problem:
      "Preparing business data for SAP migration can involve inconsistent spreadsheets, manual column mapping, data cleanup, and repeated validation. These steps make it harder to identify errors and prepare reliable import files.",
    solution:
      "Certus brings spreadsheet upload, column mapping, data cleaning, transformation, validation, and SAP-ready file generation into one workflow. It highlights detected errors in the source spreadsheet so users can review and correct them.",
    technicalImplementation:
      "The project uses RedwoodJS and React for the application interface, GraphQL for the API layer, TypeScript for application code, Tailwind CSS for styling, and PostgreSQL for data storage.",

    description:
      "Certus is a data validation and transformation platform that streamlines the process of preparing business data for SAP migration. It helps businesses ensure their product, supplier, and customer records are properly mapped, cleaned, and validated before being imported into SAP.",

    role: "Design & Development",
    timeline: "2026",

    stack: [
      "RedwoodJS",
      "React",
      "GraphQL",
      "TypeScript",
      "Tailwind CSS",
      "Postgres",
    ],

    features: [
      "Responsive interface across desktop, tablet, and mobile",
      "Reusable component-based architecture",
      "Smooth interaction and scroll-based motion",
      "Structured content hierarchy",
      "Performance-conscious frontend implementation",
    ],

    variant: "certus",
    theme: "dark",
  },

  {
    number: "03",
    slug: "friday-planner",
    title: "Friday Planner",
    category: "Web Experience",
    year: "2025",

    // Add image files under public/images/projects/friday-planner/
       thumbnail: "/images/confidential-logo.jpg",
    // coverImage: "/images/projects/friday-planner/cover.webp",
    // gallery: ["/images/projects/friday-planner/dashboard.webp"],

    description:
      "PM Planner is an internal workforce planning and resource management platform designed to help organizations manage consultant assignments, project staffing, and workforce capacity. It provides a centralized system for tracking consultants, customer projects, mandays allocation, and resource availability, helping management make informed staffing decisions.",

    overview:
      "PM Planner streamlines consultant and project resource management by providing tools to maintain consultant profiles, employment records, skills, certifications, and work status. It allows users to manage customers and projects, define SAP module requirements, and assign consultants based on project needs and available capacity. The platform also includes an assignment approval workflow, holiday calendar management, and capacity analytics to monitor mandays allocation across projects. Additionally, it offers various management reports with CSV export functionality, role-based access control, and activity logs to track user access and record changes.",

    problem:
      "Organizations need a centralized way to keep track of consultant profiles, customer projects, staffing assignments, and workforce capacity. Without consolidated information, resource planning and staffing decisions become harder to coordinate.",
    solution:
      "PM Planner centralizes consultant and project information and supports assignment workflows, approval, holiday management, capacity analytics, management reports, CSV exports, role-based access, and activity logs.",
    technicalImplementation:
      "The supplied project details identify WordPress, Gutenberg, GenerateBlocks, and CSS as the technologies used. The available description does not specify a separate API architecture or database design.",

    role: "Web Design & Development",
    timeline: "2025",

    stack: ["WordPress", "Gutenberg", "GenerateBlocks", "CSS"],

    features: [
      "Responsive healthcare-focused layout",
      "Clear navigation and content hierarchy",
      "Reusable Gutenberg-based sections",
      "Accessible typography and spacing",
      "Mobile-first responsive implementation",
    ],

    variant: "friday-planner",
    theme: "light",
  },

  {
    number: "04",
    slug: "pepsi",
    title: "Pepsi Philippines",
    category: "Technology",
    year: "2026",

    // Add image files under public/images/projects/pepsi/
        thumbnail: "/images/confidential-logo.jpg",
    // coverImage: "/images/projects/pepsi/cover.webp",
    // gallery: ["/images/projects/pepsi/screen-01.webp"],

    description:
      "specific business requirements. Built around a content management system (CMS), it allows users to organize and maintain structured information, making data preparation more efficient and consistent. Its purpose is to simplify SAP-related processes by providing an accessible and organized way to handle business data requests.",

    overview:
      "A CMS-powered web application designed to generate request-specific data for SAP-related business processes. It simplifies data preparation through structured content management and automated data generation, helping streamline internal workflows and support business operations.",

    problem:
      "Preparing request-specific data for SAP-related business processes can require information to be organized consistently around different business requirements.",
    solution:
      "The CMS-powered application organizes structured information and supports automated generation of request-specific data to help streamline internal business workflows.",
    technicalImplementation:
      "The supplied technology stack is PHP, Laravel, Vue.js, JavaScript, and Microsoft SQL Server. The available project description does not provide further details about API design or database architecture.",

    role: "Web Design & Development",
    timeline: "2026",

    stack: ["PHP", "Laravel", "Vuejs", "JavaScript", "MS SQL Server"],

    features: [
      "Structured technology-focused content",
      "Responsive page layouts",
      "Reusable website sections",
      "Clear information hierarchy",
      "Clean and maintainable styling",
    ],

    variant: "pepsi",
    theme: "dark",
  },

  {
    number: "05",
    slug: "hris",
    title: "Human Resources Information System (HRIS)",
    category: "Technology",
    year: "2026",

    // Add image files under public/images/projects/hris/
    // thumbnail: "/images/projects/hris/thumbnail.webp",
    // coverImage: "/images/projects/hris/cover.webp",
    // gallery: ["/images/projects/hris/dashboard.webp"],

    description:
      "The system simplifies HR operations by providing tools for managing employee profiles, personal information, employment details, departments, positions, and other workforce-related records. It helps HR personnel maintain organized employee data, reduce manual administrative tasks, and improve access to important workforce information. With centralized data management and streamlined workflows, HRIS supports more efficient human resource operations and better workforce administration.",

    overview:
      "HRIS is a centralized Human Resource Information System designed to streamline employee management and HR operations. It provides organizations with an efficient way to manage employee records, monitor employment information, and organize essential human resource processes through a unified platform.",

    problem:
      "HR teams need an organized way to maintain employee profiles, personal information, employment details, departments, positions, and other workforce records.",
    solution:
      "HRIS provides a centralized platform for managing employee information and supporting more organized human resource operations.",
    technicalImplementation:
      "The project uses RedwoodJS, React, GraphQL, TypeScript, Tailwind CSS, and PostgreSQL. The supplied details do not describe specific API endpoints or database relationships.",

    role: "Web Design & Development",
    timeline: "2026",

    stack: [
      "RedwoodJS",
      "React",
      "GraphQL",
      "TypeScript",
      "Tailwind CSS",
      "Postgres",
    ],

    features: [
      "Structured technology-focused content",
      "Responsive page layouts",
      "Reusable website sections",
      "Clear information hierarchy",
      "Clean and maintainable styling",
    ],

    variant: "hris",
    theme: "dark",
  },

  {
    number: "06",
    slug: "hertz-philippines",
    title: "Hertz Philippines",
    category: "Technology",
    year: "2023",

    // Add image files under public/images/projects/hertz/
        thumbnail: "/images/confidential-logo.jpg",
    // coverImage: "/images/projects/hertz/cover.webp",
    // gallery: ["/images/projects/hertz/vehicles.webp"],

    description:
      "The platform offers a seamless vehicle rental experience through an online booking system where customers can browse available vehicles, review rental details, and select their preferred rental locations and schedules. It supports various transportation services, including self-drive rentals, chauffeur-driven services, and long-term vehicle leasing. With its vehicle selection, flexible booking options, and nationwide branch network, Hertz Philippines makes arranging transportation more accessible and convenient for both personal and business travel.",

    overview:
      "Hertz Philippines is a car rental and mobility platform that provides convenient transportation solutions for individuals and businesses. It allows customers to explore vehicle options, check rental rates, choose pick-up and drop-off locations, and make online reservations for their travel needs.",

    problem:
      "Customers need a convenient way to explore rental vehicles, compare rental details, choose locations and schedules, and arrange transportation.",
    solution:
      "The platform provides vehicle browsing and online reservations, with options covering self-drive rentals, chauffeur-driven services, and long-term vehicle leasing.",
    technicalImplementation:
      "The supplied technology stack is PHP, Laravel, Vue.js, jQuery, and MySQL. Specific API architecture and database implementation details were not included in the project information.",

    role: "Web Design & Development",
    timeline: "2023",

    stack: ["PHP", "Laravel", "Vuejs", "Jquery", "MySQL"],

    features: [
      "Structured technology-focused content",
      "Responsive page layouts",
      "Reusable website sections",
      "Clear information hierarchy",
      "Clean and maintainable styling",
    ],

    variant: "hertz",
    theme: "dark",
  },

  {
    number: "07",
    slug: "medisync",
    title: "MediSync",
    category: "Technology",
    year: "2023",

    // Add image files under public/images/projects/medisync/
    // thumbnail: "/images/projects/medisync/thumbnail.webp",
    // coverImage: "/images/projects/medisync/cover.webp",
    // gallery: ["/images/projects/medisync/dashboard.webp"],

    description:
      "A healthcare management platform that streamlines patient records, appointment scheduling, and medical billing for clinics and hospitals.",

    overview:
      "MediSync is a technology-focused website concept built around structured content, clear navigation, and a modern visual language. The goal was to create a professional digital presence without sacrificing usability.",

    problem:
      "Clinics and hospitals need to coordinate patient records, appointment scheduling, and medical billing as part of their healthcare management workflows.",
    solution:
      "MediSync is described as a healthcare management platform intended to bring patient records, appointment scheduling, and medical billing into a streamlined system.",
    technicalImplementation:
      "The supplied technology stack is PHP, Laravel, Vue.js, jQuery, and MySQL. Further details about its architecture, APIs, and database structure were not provided.",

    role: "Web Design & Development",
    timeline: "2023",

    stack: ["PHP", "Laravel", "Vuejs", "Jquery", "MySQL"],

    features: [
      "Structured technology-focused content",
      "Responsive page layouts",
      "Reusable website sections",
      "Clear information hierarchy",
      "Clean and maintainable styling",
    ],

    variant: "medisync",
    theme: "dark",
  },

  {
    number: "08",
    slug: "novatech",
    title: "NovaTech",
    category: "Technology",
    year: "2023",

    // Add image files under public/images/projects/novatech/
    thumbnail: "/images/novatech/novatech.png",
    // coverImage: "/images/projects/novatech/cover.webp",
    // gallery: ["/images/projects/novatech/home.webp"],

    description:
      "A technology solutions company website that showcases innovative products, services, and industry expertise.",

    overview:
      "NovaTech is a technology-focused website concept built around structured content, clear navigation, and a modern visual language. The goal was to create a professional digital presence without sacrificing usability.",

    problem:
      "A technology solutions company needs a clear online presence to communicate its products, services, and industry expertise.",
    solution:
      "NovaTech presents company information through a website focused on structured content, clear navigation, and a modern visual language.",
    technicalImplementation:
      "The supplied technology stack is PHP, Laravel, Vue.js, jQuery, and MySQL. Further details about architecture, APIs, and database structure were not provided.",

    role: "Web Design & Development",
    timeline: "2023",

    stack: ["PHP", "Laravel", "Vuejs", "Jquery", "MySQL"],

    features: [
      "Structured technology-focused content",
      "Responsive page layouts",
      "Reusable website sections",
      "Clear information hierarchy",
      "Clean and maintainable styling",
    ],

    variant: "novatech",
    theme: "dark",
  },

  {
    number: "09",
    slug: "smilecare-dental-clinic",
    title: "SmileCare Dental Clinic",
    category: "Technology",
    year: "2023",

    // Add image files under public/images/projects/smilecare/
    // thumbnail: "/images/projects/smilecare/thumbnail.webp",
    // coverImage: "/images/projects/smilecare/cover.webp",
    // gallery: ["/images/projects/smilecare/home.webp"],

    description:
      "A modern dental clinic website that provides information about services, appointment booking, and patient resources.",

    overview:
      "SmileCare Dental Clinic is a technology-focused website concept built around structured content, clear navigation, and a modern visual language. The goal was to create a professional digital presence without sacrificing usability.",

    problem:
      "A dental clinic needs a clear online destination where visitors can find information about its services, appointment booking, and patient resources.",
    solution:
      "SmileCare Dental Clinic is described as a clinic website concept focused on structured content, clear navigation, and a modern visual presentation.",
    technicalImplementation:
      "The supplied technology stack is PHP, Laravel, Vue.js, jQuery, and MySQL. Further details about architecture, APIs, and database structure were not provided.",

    role: "Web Design & Development",
    timeline: "2023",

    stack: ["PHP", "Laravel", "Vuejs", "Jquery", "MySQL"],

    features: [
      "Structured technology-focused content",
      "Responsive page layouts",
      "Reusable website sections",
      "Clear information hierarchy",
      "Clean and maintainable styling",
    ],

    variant: "smilecare",
    theme: "dark",
  },

  {
    number: "10",
    slug: "ar-creatives",
    title: "AR Creatives",
    category: "Technology",
    year: "2023",

    // Add image files under public/images/projects/arcreatives/
    thumbnail: "/images/arcreatives/arcreatives.png",
    // coverImage: "/images/projects/arcreatives/cover.webp",
    // gallery: ["/images/projects/arcreatives/home.webp"],

    overview:
      "A creative portfolio website designed to showcase sports photography, highlight visual content, and present social media marketing services. It provides a platform for displaying photography collections, featuring creative projects, and communicating service offerings through an engaging and visually focused experience.",

    problem:
      "Photographers and creative professionals need an effective online presence to showcase their work and attract potential clients. Relying solely on social media platforms can make it difficult to organize portfolios, establish a distinct brand identity, and present services in a professional and centralized space.",

    solution:
      "I developed a dedicated portfolio website that brings sports photography, creative content, and social media marketing services together in one platform. It provides an organized way to showcase visual work, communicate service offerings, and establish a professional online presence.",

    technicalImplementation:
      "As the Full Stack Developer, I handled the website's planning, design, and development, focusing on creating a visually engaging interface, responsive layouts, and an organized structure for presenting photography and marketing services.",

    description:
      "A creative portfolio website focused on sports photography and social media marketing. It serves as a digital showcase for visual content, photography projects, and marketing services, helping establish a professional online presence and connect with potential clients.",
    role: "Web Design & Development",
    timeline: "2023",

    stack: ["PHP", "Laravel", "Vuejs", "Jquery", "MySQL"],

    features: [
      "Structured technology-focused content",
      "Responsive page layouts",
      "Reusable website sections",
      "Clear information hierarchy",
      "Clean and maintainable styling",
    ],

    variant: "arcreatives",
    theme: "dark",
  },

    {
    number: "11",
    slug: "inventory",
    title: "Inventory Management System",
    category: "Technology",
    year: "2023",

    // Add image files under public/images/projects/arcreatives/
    // thumbnail: "/images/arcreatives/arcreatives.png",
    // coverImage: "/images/projects/arcreatives/cover.webp",
    // gallery: ["/images/projects/arcreatives/home.webp"],

    overview:
      "A personal project focused on simplifying inventory management through a centralized platform for tracking products, stock levels, and inventory movements. It allows users to manage product records, monitor stock availability, and record incoming and outgoing items. The system aims to provide a more organized approach to inventory tracking while reducing reliance on manual records and spreadsheets.",

    problem:
      "Managing inventory manually can become difficult as product records and stock movements increase. Relying on spreadsheets or manual tracking can lead to inaccurate stock counts, outdated information, and difficulties monitoring product availability.",

    solution:
      "I developed a centralized inventory management solution that brings product management, stock monitoring, and inventory tracking into one platform. It provides an organized way to manage product information, record stock movements, and maintain updated inventory records.",

    technicalImplementation:
      "As the Lead Developer, I handled the system's planning, architecture, and development, including implementing its core features and designing workflows to support efficient inventory management.",

    description:
      "An independently developed Inventory Management System designed to simplify product management and stock tracking. The platform provides a centralized way to monitor inventory levels, manage product records, and track stock movements, helping create a more organized and efficient inventory management process.",
    role: "Web Design & Development",
    timeline: "2023",

    stack: ["PHP", "Laravel", "Vuejs", "Jquery", "MySQL"],

    features: [
      "Structured technology-focused content",
      "Responsive page layouts",
      "Reusable website sections",
      "Clear information hierarchy",
      "Clean and maintainable styling",
    ],

    variant: "arcreatives",
    theme: "dark",
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
