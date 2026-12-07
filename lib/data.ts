import {
    ICertification,
    IEducation,
    IExperience,
    IProject,
    ISkill,
} from '@/types';

export const GENERAL_INFO = {
    email: 'danesvara2002@gmail.com',

    emailSubject: "Let's collaborate on a project",
    emailBody: 'Hi Pedro, I am reaching out to you because...',

    linkedin: 'https://www.linkedin.com/in/pedro-henrique-d-m-santos',
    github: 'https://github.com/PedroDanesvara',
};

export const SOCIAL_LINKS = [
    { name: 'github', url: GENERAL_INFO.github },
    { name: 'linkedin', url: GENERAL_INFO.linkedin },
];

export const MY_STACK: Record<string, ISkill[]> = {
    backend: [
        { name: 'Python', icon: '/logo/python.svg' },
        { name: 'Django', icon: '/logo/django.svg' },
        { name: 'Django REST Framework', icon: '/logo/djangorest.svg' },
        { name: '.NET/C#', icon: '/logo/dotnet.svg' },
        { name: 'Node.js', icon: '/logo/node.png' },
        { name: 'Express.js', icon: '/logo/express.png' },
        { name: 'REST APIs', glyph: 'braces' },
        { name: 'Perl', icon: '/logo/perl.svg' },
        { name: 'Java', icon: '/logo/java.svg' },
        { name: 'Microservices', glyph: 'boxes' },
    ],
    frontend: [
        { name: 'React', icon: '/logo/react.png' },
        { name: 'Next.js', icon: '/logo/next.png' },
        { name: 'TypeScript', icon: '/logo/ts.png' },
        { name: 'JavaScript', icon: '/logo/js.png' },
        { name: 'Angular', icon: '/logo/angular.svg' },
        { name: 'Redux', icon: '/logo/redux.png' },
        { name: 'Tailwind CSS', icon: '/logo/tailwind.png' },
    ],
    mobile: [
        { name: 'React Native', icon: '/logo/react-native.png' },
        { name: 'Firebase', icon: '/logo/firebase.svg' },
    ],
    data: [
        { name: 'PostgreSQL', icon: '/logo/postgreSQL.png' },
        { name: 'MySQL', icon: '/logo/mysql.svg' },
        { name: 'Oracle Database', icon: '/logo/oracle.svg' },
        { name: 'MongoDB', icon: '/logo/mongodb.svg' },
        { name: 'SQL', glyph: 'database' },
    ],
    'cloud & devops': [
        { name: 'AWS (Lambda, EC2)', icon: '/logo/aws.png' },
        { name: 'Azure', icon: '/logo/azure.svg' },
        { name: 'Bicep/IaC', glyph: 'blocks' },
        { name: 'Docker', icon: '/logo/docker.svg' },
        { name: 'GitHub Actions', icon: '/logo/github-actions.svg' },
        { name: 'CI/CD', glyph: 'workflow' },
        { name: 'Linux', icon: '/logo/linux.svg' },
        { name: 'Git', icon: '/logo/git.png' },
    ],
    testing: [
        { name: 'Vitest', icon: '/logo/vitest.svg' },
        { name: 'Playwright', icon: '/logo/playwright.svg' },
        { name: 'xUnit', glyph: 'test-tube' },
        { name: 'unittest', icon: '/logo/unittest.webp' },
        { name: 'Test automation', glyph: 'flask' },
    ],
    domain: [{ name: 'Payment systems', glyph: 'credit-card' }],
};

export const PROJECTS: IProject[] = [
    {
        title: 'Stelar Pay',
        slug: 'stelar-pay',
        techStack: [
            'Python',
            'Django',
            'C#',
            '.NET',
            'React',
            'Next.js',
            'React Native',
            'Azure',
            'Bicep',
            'GitHub Actions',
            'Playwright',
            'xUnit',
            'CI/CD',
            'IaC',
        ],
        thumbnail: '/projects/images/stelar-dashboard.webp',
        thumbnailAlt:
            'Stelar checkout dashboard with sales overview and onboarding checklist',
        longThumbnail: '/projects/images/stelar-dashboard-full.webp',
        images: [
            {
                src: '/projects/images/stelar-dashboard.webp',
                alt: 'Stelar checkout dashboard with sales overview and onboarding checklist',
                width: 1600,
                height: 894,
            },
            {
                src: '/projects/images/stelar-dashboard-full.webp',
                alt: 'Full Stelar checkout dashboard, including customization shortcuts and app connections',
                width: 1600,
                height: 2260,
            },
            {
                src: '/projects/images/stelar-checkout-templates.webp',
                alt: 'Stelar checkout templates for customizing the payment page',
                width: 1600,
                height: 894,
            },
            {
                src: '/projects/images/stelar-payment-gateways.webp',
                alt: 'Stelar payment gateway settings',
                width: 1600,
                height: 894,
            },
            {
                src: '/projects/images/stelar-products.webp',
                alt: 'Stelar product catalog',
                width: 1600,
                height: 894,
            },
            {
                src: '/projects/images/stelar-integrations.webp',
                alt: 'Stelar integrations with external apps',
                width: 1600,
                height: 894,
            },
            {
                src: '/projects/images/stelar-analytics.webp',
                alt: 'Stelar analytics report of sales and store performance',
                width: 1600,
                height: 894,
            },
            {
                src: '/projects/images/stelar-orders.webp',
                alt: 'Stelar sales orders list with payment status',
                width: 1600,
                height: 894,
            },
            {
                src: '/projects/images/stelar-order-bumps.webp',
                alt: 'Stelar order bumps setup for checkout offers',
                width: 1600,
                height: 894,
            },
        ],
        liveUrl: 'https://app.stelarpayments.com/',
        year: 2025,
        displayDate: '2025',
        description: `Stelar Payments is a payment checkout platform. I worked hands-on across the full stack to build and evolve it, contributing to backend services, frontend applications, mobile development, automated testing, and cloud infrastructure.`,
        role: `Software Engineer<br><br>
        <ul>
            <li>Developed backend services using Python, Django, and .NET (C#), and built web applications with React and Next.js.</li>
            <li>Developed and integrated mobile features using React Native.</li>
            <li>Designed and implemented automated testing with Python unittest, xUnit, and Playwright.</li>
            <li>Built CI/CD pipelines with GitHub Actions, automating testing and deployments to staging and production environments.</li>
            <li>Managed Azure cloud resources and implemented Infrastructure as Code (IaC) using Bicep to provision and replicate environments.</li>
            <li>Contributed to software architecture decisions and implemented AI-assisted development and documentation workflows.</li>
        </ul>
        `,
    },
    {
        title: 'ERP API',
        slug: 'erp-api',
        techStack: [
            'Django',
            'Django REST Framework',
            'MySQL',
            'SQL',
            'Git',
            'Docker',
        ],
        images: [],
        sourceCode: 'https://github.com/PedroDanesvara/ERP_api',
        year: 2024,
        displayDate: 'Nov 2024',
        contributors: ['Iago'],
        description: `A REST API for enterprise resource planning (ERP) systems. It supports sign-up and login with JWT tokens, registering a company and its employees, defining roles, groups, and permissions per company, and assigning and managing tasks. Built with Django REST Framework on a MySQL database running in a Docker container, with every endpoint documented.`,
        role: '',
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

export const MY_EXPERIENCE: IExperience[] = [
    {
        company: 'CSG',
        employmentType: 'Full-time',
        location: 'Londrina, Paraná, Brazil',
        workMode: 'Remote',
        roles: [
            {
                title: 'Software Engineer',
                duration: 'Sep 2025 – Nov 2026',
                summary:
                    'Worked on a team developing and modernizing enterprise software for the telecom industry, collaborating day to day with 4 other international teams.',
                bullets: [
                    'Migrated at least 3 backend modules from Perl to Python as part of the gradual modernization of legacy telecom applications, alongside moving frontend applications to Angular.',
                    'Built the automated test suite for the Angular frontend with Vitest, covering all frontend tests, speeding up test runs, and adding them to the CI/CD pipeline so every change is checked automatically.',
                    'Developed and integrated microservices using PostgreSQL, Oracle Database, AWS Lambda, and Amazon EC2.',
                    'Helped introduce Spec-Driven Development (SDD), giving the team a written spec for each feature so requirements, API contracts, and test cases were agreed before implementation started.',
                    'Built proofs of concept to assess whether proposed features were feasible, so the team could decide what to build before committing development time.',
                ],
                tech: [
                    'Python',
                    'Perl',
                    'Angular',
                    'PostgreSQL',
                    'Oracle Database',
                    'AWS Lambda',
                    'Amazon EC2',
                    'Vitest',
                    'Microservices',
                    'SDD',
                ],
            },
        ],
    },
    {
        company: 'Stelar Pay',
        employmentType: 'Full-time',
        location: 'Taubaté, São Paulo, Brazil',
        workMode: 'Remote',
        roles: [
            {
                title: 'Software Engineer',
                duration: 'Jan 2025 – Sep 2025',
                summary:
                    'Worked hands-on across the full stack to build and evolve a payment platform, contributing to backend services, frontend applications, mobile development, automated testing, and cloud infrastructure.',
                bullets: [
                    'Developed backend services using Python, Django, and .NET (C#), and built web applications with React and Next.js.',
                    'Developed and integrated mobile features using React Native.',
                    'Designed and implemented automated testing with Python unittest, xUnit, and Playwright.',
                    'Built CI/CD pipelines with GitHub Actions, automating testing and deployments to staging and production environments.',
                    'Managed Azure cloud resources and implemented Infrastructure as Code (IaC) using Bicep to provision and replicate environments.',
                    'Contributed to software architecture decisions and implemented AI-assisted development and documentation workflows.',
                ],
                tech: [
                    'Python',
                    'Django',
                    'C#',
                    '.NET',
                    'React',
                    'Next.js',
                    'React Native',
                    'Azure',
                    'Bicep',
                    'GitHub Actions',
                    'Playwright',
                    'xUnit',
                    'CI/CD',
                    'IaC',
                ],
                link: {
                    label: 'Stelar Payments - Checkout Platform',
                    url: 'https://app.stelarpayments.com/',
                },
            },
        ],
    },
    {
        company: 'MULTTI - Tecnologia e Integrações',
        employmentType: 'Full-time',
        location: 'Brazil',
        workMode: 'Remote',
        roles: [
            {
                title: 'Software Engineer',
                duration: 'Sep 2024 – Sep 2025',
                summary:
                    'Developed and maintained web and mobile applications focused on payment processing, business management, and system integrations.',
                bullets: [
                    'Developed custom applications for in-store payment terminals.',
                    'Improved React Native applications, addressing usability issues and refining the user experience.',
                    'Modernized mobile push notification functionality using Firebase Cloud Messaging.',
                    'Enhanced a web-based management platform using React and Node.js, implementing features for order management, customer registration, filtering, and data visualization.',
                ],
                tech: [
                    'React',
                    'React Native',
                    'Node.js',
                    'Firebase Cloud Messaging',
                    'Payment Integrations',
                ],
            },
        ],
    },
    {
        company: 'Sintatica',
        location: 'Brazil',
        workMode: 'Remote',
        roles: [
            {
                title: 'Software Engineer',
                duration: 'Jul 2023 – Mar 2025',
                summary:
                    'Developed and improved web applications, backend services, cloud infrastructure, and user-facing features for a technology startup focused on digital writing automation.',
                bullets: [
                    "Migrated the platform's entire infrastructure from Heroku to AWS, reducing cloud computing costs by 46%.",
                    'Improved the user registration flow, reducing user drop-off during onboarding by 50%.',
                    'Refactored legacy code and developed a REST API following SOLID principles and Clean Code practices.',
                    'Built an analytics dashboard to track user activity and provide insights into platform usage.',
                    'Automated marketing workflows through integrations with Mailchimp, SendGrid, Zapier, and Pipefy.',
                    "Developed and optimized the company's website using WordPress, generating over 10,000 impressions in one month and achieving a PageSpeed Insights SEO score of 100.",
                ],
                tech: [
                    'Python',
                    'Django',
                    'REST APIs',
                    'AWS',
                    'WordPress',
                    'SOLID',
                    'Clean Code',
                    'Third-Party Integrations',
                ],
            },
        ],
    },
    {
        company: 'Bits Jr. Soluções em TI',
        employmentType: 'Part-time',
        location: 'Marabá, Pará, Brazil',
        workMode: 'On-site',
        roles: [
            {
                title: 'President',
                duration: 'Feb 2023 – Feb 2024',
                summary:
                    'Contributed to the development of web applications and digital solutions for academic and business projects.',
                bullets: [
                    'Built a web platform for the COAMA conference, supporting over 500 registrations and the issuance of more than 300 digital certificates.',
                    "Developed and optimized the organization's website using WordPress, achieving a PageSpeed Insights SEO score of 96.",
                    'Collaborated with project teams on the delivery of web-based solutions and internal process improvements.',
                ],
                tech: [
                    'PostgreSQL',
                    'Django',
                    'Linux',
                    'Tailwind CSS',
                    'WordPress',
                    'SEO',
                ],
            },
            {
                title: 'Vice President and People Officer, Management and Strategy Chief',
                duration: 'Aug 2022 – Feb 2023',
                bullets: [
                    "Structured the company's management workflow, streamlining key processes such as hiring, offboarding, contract drafting, meeting organization, and contact management.",
                    "Developed a mobile application focused on solar energy management, supporting the company's growth in the renewable energy sector.",
                    "Created the company's promotional website using React, enhancing its online presence and brand visibility.",
                    "Defined core organizational practices, including regular meetings, as well as establishing the company's vision, values, and mission.",
                ],
                tech: [
                    'JavaScript',
                    'Git',
                    'React.js',
                    'Python',
                    'Django',
                    'Django REST Framework',
                ],
            },
        ],
    },
];

export const EDUCATION: IEducation = {
    school: 'Universidade Federal do Sul e Sudeste do Pará (Unifesspa)',
    degree: 'B.Eng. (Bacharelado) in Computer Engineering',
    duration: 'Feb 2020 – Dec 2025',
};

export const CERTIFICATIONS: ICertification = {
    provider: 'UFPA',
    course: 'Technologies for Full Stack Development',
    modules: [
        {
            name: 'Module 4 Backend Development with Node and Loopback',
            date: 'Sep 2024',
            skills: [
                'Node.js',
                'Express.js',
                'REST API',
                'PostgreSQL',
                'SQL',
                'Docker',
            ],
        },
        {
            name: 'Module 3 Frontend Development with React',
            date: 'Aug 2024',
            skills: ['React', 'TypeScript', 'Redux'],
        },
        {
            name: 'Module 2 Database Technologies',
            date: 'Jul 2024',
            skills: ['SQL', 'PostgreSQL', 'MySQL', 'MongoDB'],
        },
        {
            name: 'Module 1 Introduction to Docker',
            date: 'Jun 2024',
        },
    ],
};
