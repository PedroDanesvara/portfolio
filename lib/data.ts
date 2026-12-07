import { IProject } from '@/types';

export const GENERAL_INFO = {
    email: 'danesvara2002@gmail.com',

    emailSubject: "Let's collaborate on a project",
    emailBody: 'Hi Pedro, I am reaching out to you because...',

    upworkProfile: 'https://www.linkedin.com/in/pedro-henrique-d-m-santos/',
};

export const SOCIAL_LINKS = [
    { name: 'github', url: 'https://github.com/PedroDanesvara' },
    { name: 'linkedin', url: 'https://www.linkedin.com/in/pedro-henrique-d-m-santos/' },
];

export const MY_STACK = {
    frontend: [
        {
            name: 'Javascript',
            icon: '/logo/js.png',
        },
        {
            name: 'Typescript',
            icon: '/logo/ts.png',
        },
        {
            name: 'React',
            icon: '/logo/react.png',
        },
        {
            name: 'React Native',
            icon: '/logo/react-native.png',
        },
        {
            name: 'Next.js',
            icon: '/logo/next.png',
        },
        {
            name: 'Redux',
            icon: '/logo/redux.png',
        },
        {
            name: 'Tailwind CSS',
            icon: '/logo/tailwind.png',
        },
        {
            name: 'GSAP',
            icon: '/logo/gsap.png',
        },
        {
            name: 'Frammer Motion',
            icon: '/logo/framer-motion.png',
        },
        {
            name: 'SASS',
            icon: '/logo/sass.png',
        },
        {
            name: 'Bootstrap',
            icon: '/logo/bootstrap.svg',
        },
        {
            name: 'shadcn',
            icon: '/logo/shadcn-ui.png',
        },
        {
            name: 'Material UI',
            icon: '/logo/material-ui.png',
        },
        {
            name: 'Zod',
            icon: '/logo/zod.png',
        },
    ],
    backend: [
        {
            name: 'Django',
            icon: '/logo/django.png',
        },
        {
            name: 'Node.js',
            icon: '/logo/node.png',
        },
        {
            name: 'Nest.js',
            icon: '/logo/nest.svg',
        },
        {
            name: 'Express.js',
            icon: '/logo/express.png',
        },
    ],
    database: [
        {
            name: 'MySQL',
            icon: '/logo/mysql.svg',
        },
        {
            name: 'PostgreSQL',
            icon: '/logo/postgreSQL.png',
        },
        {
            name: 'MongoDB',
            icon: '/logo/mongodb.svg',
        },
        {
            name: 'Prisma',
            icon: '/logo/prisma.png',
        },
    ],
    testing: [
        {
            name: 'Jest',
            icon: '/logo/jest.png',
        },
        {
            name: 'Cypress',
            icon: '/logo/cypress.svg',
        },
        {
            name: 'Unittest',
            icon: '/logo/unittest.webp',
        },
        {
            name: 'Pytest',
            icon: '/logo/pytest.png',
        },
    ],
    tools: [
        {
            name: 'Git',
            icon: '/logo/git.png',
        },
        {
            name: 'Docker',
            icon: '/logo/docker.svg',
        },
        {
            name: 'AWS',
            icon: '/logo/aws.png',
        },
        {
            name: 'Postman',
            icon: '/logo/postman.webp',
        },
        {
            name: 'Figma',
            icon: '/logo/figma.png',
        },
    ],
};

export const PROJECTS: IProject[] = [
    {
        title: 'Stelar Pay',
        slug: 'stelar-pay',
        techStack: [
            'React',
            'React Native',
            'Django Rest Framework',
            'Django',
            'MySQL',
            'Zod',
            'Zustand',
            'Cypress',
            'Pytest',
            'Redux',
            'Tailwind CSS', 
            'Api Integration',
            'AWS',
            'Docker',
            'Git',
        ],
        thumbnail: '/projects/images/stelar-pay-1.jpeg',
        longThumbnail: '/projects/images/stelar-pay-1.jpeg',
        images: [
            '/projects/images/stelar-pay-1.jpeg',
        ],
        liveUrl: 'https://app.stelarpaycheckout.com/',
        year: 2025,
        description: `Stelar Pay is a transparent checkout platform with Pix, boleto, and credit card integrations.`,
        role: `I worked as a Software Engineer, leading the build of a transparent checkout platform and coordinating a development team. <br><br>
        My responsibilities included:<br>

        <ul>
            <li>Architecture and technology stack: I designed the system architecture and defined the technology stack, using Django for the backend, React with Next.js for the frontend, and React Native for the mobile app.</li>
            <li>Full-stack development: I contributed across frontend, backend, and mobile, keeping the applications integrated and performant.</li>
            <li>Continuous integration and deployment (CI/CD): I implemented CI/CD pipelines with automated tests, using UnitTest for unit tests and Cypress for end-to-end (E2E) tests, and configured automatic deploys to staging and production.</li>
            <li>AI-assisted code review: I set up code review processes assisted by artificial intelligence tools, raising the quality and consistency of the code.</li>
            <li>DevOps and infrastructure: I managed servers and resources on Heroku, optimizing the cloud infrastructure for staging and production.</li>
            <li>Version control: I used GitHub for source control, making collaboration and change tracking easier.</li>
        </ul>
        
        `,
    },
    // {
    //     title: 'AgileGo',
    //     slug: 'agilego',
    //     techStack: [
    //         'Next.js',
    //         'MySQL',
    //         'Material UI',
    //         'Django Rest Framework',
    //     ],
    //     thumbnail: '/projects/thumbnail/resume-roaster.jpg',
    //     longThumbnail: '/projects/long/resume-roaster.jpg',
    //     images: [
    //         '/projects/images/resume-roaster-1.png',
    //         '/projects/images/resume-roaster-2.png',
    //         '/projects/images/resume-roaster-3.png',
    //     ],
    //     liveUrl: 'https://resume-roaster.vercel.app/',
    //     year: 2023,
    //     description:
    //         'Resume Roaster is a web application designed to provide tailored resume feedback and professional writing services. Built with Next.js, PostgreSQL, Prisma, and Tailwind CSS, it integrates GPT-4 for AI-powered recommendations. The platform also includes peer-to-peer reviews with a points-based system, fostering a collaborative and engaging experience. Targeting freshers, experienced professionals, and programmers, it helps optimize resumes for job-specific success.',
    //     role: `As the sole developer and business owner, I:<br/>
    //     - Designed and developed the platform end-to-end using Next.js, PostgreSQL, Prisma, and Tailwind CSS.<br/>
    //     - Integrated GPT-4 for AI-driven feedback and insights.<br/>
    //     - Implemented complex SQL queries, including one to identify the top two resumes based on user points.`,
    // },
    // {
    //     title: 'Sintática',
    //     slug: 'sintatica',
    //     techStack: [
    //         'React.js',
    //         'Redux',
    //         'Tailwind CSS',
    //         'React i18n',
    //         'Framer Motion',
    //     ],
    //     thumbnail: '/projects/thumbnail/property-pro.jpg',
    //     longThumbnail: '/projects/long/property-pro.jpg',
    //     images: [
    //         '/projects/images/property-pro-1.png',
    //         '/projects/images/property-pro-2.png',
    //         '/projects/images/property-pro-3.png',
    //     ],
    //     liveUrl: 'https://demo.propertypro.siphertech.com/',
    //     year: 2023,
    //     description:
    //         'PropertyPro is a real estate management platform offering users a seamless experience to explore, manage, and view property listings. The application emphasizes accessibility and responsive design, ensuring a smooth interface across devices.',
    //     role: `As the frontend developer, I:<br/>
    //     - Built the frontend using React, Redux, RTK Query, Framer Motion, and Tailwind CSS.<br/>
    //     - Integrated dynamic state management for efficient handling of property data.<br/>
    //     - Implemented multi-language support with React i18n to cater to diverse audiences.<br/>
    //     - Enhanced user interaction with animations and transitions using Framer Motion.`,
    // },
    // {
    //     title: 'NestJS API Boilerplate',
    //     slug: 'nestjs-api-boilerplate',
    //     liveUrl: 'https://github.com/PedroDanesvara/boilerplate_nestjs',
    //     year: 2025,
    //     description: `
    //   A complete agency portfolio platform built for MTI Electronics to showcase their services, blog content, and product offerings. <br/> <br/>
      
    //   Key Features:<br/>
    //   <ul>
    //     <li>🛠️ Service Display System: Interactive service showcase with synchronized sliders</li>
    //     <li>✍️ Blog Management: SEO-friendly blog with categorization and search</li>
    //     <li>🛒 Product Catalog: Organized product display with filtering capabilities</li>
    //     <li>📱 Fully Responsive: Optimized for all device sizes</li>
    //     <li>⚡ Fast Performance: Optimized Next.js frontend with ISR (Incremental Static Regeneration)</li>
    //   </ul><br/>
      
    //   Technical Highlights:
    //   <ul>
    //     <li>Implemented complex slider synchronization logic using Swiper.js</li>
    //     <li>Customized Payload CMS admin panel for intuitive content management</li>
    //     <li>Developed reusable UI components with shadcn for design consistency</li>
    //     <li>Configured efficient data fetching strategies in Next.js</li>
    //   </ul>
    //   `,
    //     role: `
    //   Full-Stack Developer <br/>
    //   Owned the entire development lifecycle:
    //   <ul>
    //     <li>✅ Backend: Configured Payload CMS with custom collections for services, blogs, and products</li>
    //     <li>🎨 Frontend: Built all UI components using Tailwind CSS and shadcn</li>
    //     <li>🔄 State Management: Implemented client-side data fetching and caching</li>
    //     <li>🖥️ CMS Customization: Created admin interfaces for content editors</li>
    //     <li>🚀 Deployment: Set up CI/CD pipeline for Vercel hosting</li>
    //     <li>🧩 Third-Party Integration: Added Swiper.js for interactive sliders</li>
    //   </ul>
    //   `,
    //     techStack: [
    //         'Nest.js',
    //         'Prisma',
    //         'Jest',
    //         'JWT',
    //         'PostgreSQL',
    //         'Swagger',
    //         'Docker',
    //         'Git',
    //     ],
    //     thumbnail: '/projects/thumbnail/mti-electronics.webp',
    //     longThumbnail: '/projects/long/mti-electronics.webp',
    //     images: [
    //         '/projects/images/mti-electronics-1.webp',
    //         '/projects/images/mti-electronics-2.webp',
    //     ],
    // },
    // {
    //     title: 'Sistema ERP',
    //     slug: 'sistema-erp',
    //     liveUrl: '#',
    //     year: 2025,
    //     description: `
    //   A complete agency portfolio platform built for MTI Electronics to showcase their services, blog content, and product offerings. <br/> <br/>
      
    //   Key Features:<br/>
    //   <ul>
    //     <li>🛠️ Service Display System: Interactive service showcase with synchronized sliders</li>
    //     <li>✍️ Blog Management: SEO-friendly blog with categorization and search</li>
    //     <li>🛒 Product Catalog: Organized product display with filtering capabilities</li>
    //     <li>📱 Fully Responsive: Optimized for all device sizes</li>
    //     <li>⚡ Fast Performance: Optimized Next.js frontend with ISR (Incremental Static Regeneration)</li>
    //   </ul><br/>
      
    //   Technical Highlights:
    //   <ul>
    //     <li>Implemented complex slider synchronization logic using Swiper.js</li>
    //     <li>Customized Payload CMS admin panel for intuitive content management</li>
    //     <li>Developed reusable UI components with shadcn for design consistency</li>
    //     <li>Configured efficient data fetching strategies in Next.js</li>
    //   </ul>
    //   `,
    //     role: `
    //   Full-Stack Developer <br/>
    //   Owned the entire development lifecycle:
    //   <ul>
    //     <li>✅ Backend: Configured Payload CMS with custom collections for services, blogs, and products</li>
    //     <li>🎨 Frontend: Built all UI components using Tailwind CSS and shadcn</li>
    //     <li>🔄 State Management: Implemented client-side data fetching and caching</li>
    //     <li>🖥️ CMS Customization: Created admin interfaces for content editors</li>
    //     <li>🚀 Deployment: Set up CI/CD pipeline for Vercel hosting</li>
    //     <li>🧩 Third-Party Integration: Added Swiper.js for interactive sliders</li>
    //   </ul>
    //   `,
    //     techStack: [
    //         'Nest.js',
    //         'Prisma',
    //         'JWT',
    //         'Swagger',
    //         'Docker',
    //         'Git',
    //     ],
    //     thumbnail: '/projects/thumbnail/mti-electronics.webp',
    //     longThumbnail: '/projects/long/mti-electronics.webp',
    //     images: [
    //         '/projects/images/mti-electronics-1.webp',
    //         '/projects/images/mti-electronics-2.webp',
    //     ],
    // },
];

export const MY_EXPERIENCE = [
    {
        title: 'Software Engineer',
        company: 'CSG',
        duration: 'Sep 2025 - Nov 2026',
    },
    {
        title: 'Software Engineer',
        company: 'Stelar Pay',
        duration: 'Jan 2025 - Present',
    },
    {
        title: 'Software Engineer',
        company: 'MULTTI - Tecnologia e Integrações',
        duration: 'Sep 2024 - Present',
    },
    {
        title: 'Software Engineer',
        company: 'Sintática AI',
        duration: 'Jul 2023 - Mar 2025',
    },
    {
        title: 'Software Engineer',
        company: 'Bits Jr',
        duration: 'Feb 2023 - Feb 2024',
    },
    {
        title: 'Software Engineer',
        company: 'Bits Jr',
        duration: 'Aug 2022 - Feb 2023',
    },
];
