document.addEventListener('DOMContentLoaded', () => {
    
    /* ==========================================
       ROLE SYSTEM DATA (FROM 3 CVs)
       ========================================== */
    const rolesData = {
        'swe': {
            title: 'Software Engineer',
            profile: 'Final-year Information Technology student at UEH (GPA 3.68/4.0) with hands-on experience building full-stack web and mobile applications across Java, Node.js, and Python ecosystems. Comfortable across the stack – from relational/NoSQL database design to authentication, API integration, and deployment. Seeking an entry-level Software Engineer role to apply strong fundamentals in system design, clean architecture, and database management.',
            cvFile: 'https://drive.google.com/file/d/1FbxC3s_CSlEVC87PFvgrOm0CCdP-CT_V/view?usp=drive_link',
            cvLabel: 'Download Software Engineer CV',
            gpa: '3.68 / 4.0',
            focus: ['Full-stack Web & Mobile', 'Clean Architecture', 'API Integration & DB Design'],
            strengths: ['System Design', 'Problem Solving', 'Clean Code & Refactoring'],
            coursework: null,
            skillsGroups: [
                {
                    category: 'Backend Development',
                    icon: 'fa-solid fa-code text-accent-cyan',
                    items: [
                        { name: 'Java', level: 'Proficient', brand: 'brand-java' },
                        { name: 'Python', level: '', brand: 'brand-python' },
                        { name: 'Node.js', level: 'Proficient', brand: 'brand-node' },
                        { name: 'PHP', level: 'Familiar', brand: 'brand-php' },
                        { name: 'C#', level: 'Familiar', brand: 'brand-microsoft' }
                    ]
                },
                {
                    category: 'Frontend Development',
                    icon: 'fa-solid fa-cubes text-accent-purple',
                    items: [
                        { name: 'HTML5/CSS3', level: '', brand: 'brand-html' },
                        { name: 'JavaScript', level: 'Proficient', brand: 'brand-javascript' },
                        { name: 'React', level: 'Familiar', brand: 'brand-cyan' },
                        { name: 'TypeScript', level: 'Familiar', brand: 'brand-typescript' }
                    ]
                },
                {
                    category: 'Databases & Cloud',
                    icon: 'fa-solid fa-database text-accent-emerald',
                    items: [
                        { name: 'PostgreSQL', level: '', brand: 'brand-postgresql' },
                        { name: 'SQL Server', level: '', brand: 'brand-microsoft' },
                        { name: 'Firebase', level: 'Proficient', brand: 'brand-firebase' },
                        { name: 'MySQL', level: 'Familiar', brand: 'brand-mysql' },
                        { name: 'MongoDB', level: 'Familiar', brand: 'brand-mongodb' },
                        { name: 'SQLite', level: '', brand: 'brand-sqlite' }
                    ]
                },
                {
                    category: 'Tools & Platforms',
                    icon: 'fa-solid fa-laptop-code text-accent-orange',
                    items: [
                        { name: 'Git & GitHub', level: '', brand: 'brand-github' },
                        { name: 'VS Code', level: '', brand: 'brand-vscode' },
                        { name: 'Visual Studio', level: '', brand: 'brand-microsoft' },
                        { name: 'Android Studio', level: '', brand: 'brand-android' },
                        { name: 'Supabase', level: '', brand: 'brand-supabase' },
                        { name: 'phpMyAdmin', level: '', brand: 'brand-mysql' }
                    ]
                },
                {
                    category: 'Design & Analytics',
                    icon: 'fa-solid fa-chart-pie text-accent-yellow',
                    items: [
                        { name: 'Figma', level: '', brand: 'brand-orange' },
                        { name: 'Canva', level: '', brand: 'brand-orange' },
                        { name: 'Draw.io', level: '', brand: 'brand-orange' },
                        { name: 'Power BI', level: '', brand: 'brand-powerbi' },
                        { name: 'Tableau', level: '', brand: 'brand-tableau' }
                    ]
                }
            ]
        },
        'ba': {
            title: 'Business Analyst Intern',
            profile: 'IT & Management student at UEH (GPA: 8.65/10) who has led two full-cycle BA projects end-to-end - from requirements elicitation and UML/ERD modeling to UAT-ready specifications - producing 45+ system diagrams and a 9-story Agile backlog with 100% Definition-of-Done compliance. Strongest at pairing structured documentation with data analysis (SQL, Power BI) to validate decisions rather than just diagram them. Seeking a BA Intern role where I can turn ambiguous business problems into clear, testable specifications for a real product team.',
            cvFile: 'https://drive.google.com/file/d/1zVEUKuMgkjhZhI-c326N777BxK00kYk2/view?usp=drive_link',
            cvLabel: 'Download Business Analyst CV',
            gpa: '8.65 / 10',
            focus: ['Requirements Elicitation', 'UML & ERD Modeling', 'Agile/Scrum Framework'],
            strengths: ['Stakeholder Management', 'Process Analysis & Mapping', 'UAT Planning & Specs'],
            coursework: 'Systems Analysis & Design, Management Information Systems, IT Project Management, Agile/Scrum Methodologies, E-Commerce, Intelligent Decision Support Systems, Database Management Systems, Design Thinking',
            skillsGroups: [
                {
                    category: 'BA Core Capabilities',
                    icon: 'fa-solid fa-lightbulb text-accent-cyan',
                    items: [
                        { name: 'Requirements Elicitation', level: '', brand: 'brand-cyan' },
                        { name: 'Gap & As-Is/To-Be Analysis', level: '', brand: 'brand-cyan' },
                        { name: 'BRD/SRS/PRD Specification', level: '', brand: 'brand-cyan' },
                        { name: 'User Stories & Acceptance Criteria', level: '', brand: 'brand-cyan' },
                        { name: 'Test Cases & UAT Planning', level: '', brand: 'brand-cyan' },
                        { name: 'Stakeholder Management', level: '', brand: 'brand-cyan' },
                        { name: 'SDLC Frameworks (Agile/Scrum)', level: '', brand: 'brand-cyan' }
                    ]
                },
                {
                    category: 'Modeling & Design',
                    icon: 'fa-solid fa-diagram-project text-accent-purple',
                    items: [
                        { name: 'UML Modeling', level: '', brand: 'brand-orange' },
                        { name: 'BPMN process mapping', level: '', brand: 'brand-orange' },
                        { name: 'ERD Database Design', level: '', brand: 'brand-orange' },
                        { name: 'Information Architecture', level: '', brand: 'brand-orange' },
                        { name: 'Wireframing', level: '', brand: 'brand-orange' }
                    ]
                },
                {
                    category: 'Data & Analytics',
                    icon: 'fa-solid fa-chart-column text-accent-emerald',
                    items: [
                        { name: 'SQL Data Querying', level: '', brand: 'brand-postgresql' },
                        { name: 'PostgreSQL', level: '', brand: 'brand-postgresql' },
                        { name: 'Python (Pandas, NumPy)', level: '', brand: 'brand-python' },
                        { name: 'Tableau Desktop', level: '', brand: 'brand-tableau' },
                        { name: 'Power BI', level: '', brand: 'brand-powerbi' },
                        { name: 'Google Analytics 4 (GA4)', level: '', brand: 'brand-orange' }
                    ]
                },
                {
                    category: 'Diagramming & Prototyping Tools',
                    icon: 'fa-solid fa-pencil text-accent-orange',
                    items: [
                        { name: 'Figma', level: '', brand: 'brand-orange' },
                        { name: 'Draw.io', level: '', brand: 'brand-orange' },
                        { name: 'Microsoft Visio', level: '', brand: 'brand-microsoft' },
                        { name: 'Canva', level: '', brand: 'brand-orange' }
                    ]
                },
                {
                    category: 'Office & Productivity Platforms',
                    icon: 'fa-solid fa-briefcase text-accent-yellow',
                    items: [
                        { name: 'MS Word & PowerPoint', level: '', brand: 'brand-microsoft' },
                        { name: 'Advanced Excel', level: '', brand: 'brand-excel' },
                        { name: 'MS Project', level: '', brand: 'brand-microsoft' },
                        { name: 'Trello Board Automation', level: '', brand: 'brand-trello' },
                        { name: 'Git & GitHub', level: '', brand: 'brand-github' },
                        { name: 'Streak CRM', level: '', brand: 'brand-firebase' },
                        { name: 'Celonis Process Mining', level: '', brand: 'brand-orange' }
                    ]
                }
            ]
        },
        'da': {
            title: 'Data Analyst Intern',
            profile: 'Data Analyst Intern candidate with a strong IT background from UEH, specializing in data modeling, business intelligence (BI), and process mining. Hands-on experience building Star-Schema data models, automated ETL pipelines, and interactive Power BI/Tableau dashboards that processed $12M+ in sales data and cut manual reporting effort by 80%. Proficient in SQL, Python, DAX, and Process Mining (Celonis), with a proven ability to turn complex datasets into data-backed recommendations. Seeking a Data Analyst Intern role to apply my analytics and BI expertise to real business problems while continuing to grow in a data-driven team.',
            cvFile: 'https://drive.google.com/file/d/1Umxyawf5TsTedoanScWVOv_u8ysI53HO/view?usp=drive_link',
            cvLabel: 'Download Data Analyst CV',
            gpa: '8.65 / 10',
            focus: ['Data Modeling & Star Schema', 'BI Dashboard Design', 'Process Mining & ETL'],
            strengths: ['Analytical & Statistical Thinking', 'Data Cleaning & Wrangling', 'Celonis Process Mining'],
            coursework: 'Database Systems, Database Administration, Big Data and Applications, Management Information Systems, Intelligent Decision Support Systems, System Analysis & Design, Artificial Intelligence',
            skillsGroups: [
                {
                    category: 'Data Analytics & BI Tools',
                    icon: 'fa-solid fa-chart-line text-accent-cyan',
                    items: [
                        { name: 'Power BI (DAX, Power Query)', level: '', brand: 'brand-powerbi' },
                        { name: 'Tableau Desktop', level: '', brand: 'brand-tableau' },
                        { name: 'Data Visualization & Design', level: '', brand: 'brand-orange' },
                        { name: 'Google Analytics 4 (GA4)', level: '', brand: 'brand-orange' },
                        { name: 'Celonis Process Mining', level: '', brand: 'brand-orange' },
                        { name: 'MS Excel (Formulas, Pivot Tables)', level: '', brand: 'brand-excel' }
                    ]
                },
                {
                    category: 'Technical & Querying Skills',
                    icon: 'fa-solid fa-terminal text-accent-purple',
                    items: [
                        { name: 'SQL (MySQL, PostgreSQL, SQL Server)', level: 'Advanced', brand: 'brand-postgresql' },
                        { name: 'Python (Pandas, NumPy)', level: '', brand: 'brand-python' },
                        { name: 'Matplotlib & Seaborn', level: '', brand: 'brand-python' }
                    ]
                },
                {
                    category: 'Data Engineering & Modeling',
                    icon: 'fa-solid fa-database text-accent-emerald',
                    items: [
                        { name: 'Data Modeling (Star Schema, 3NF)', level: '', brand: 'brand-postgresql' },
                        { name: 'Data Cleaning & Wrangling', level: '', brand: 'brand-orange' },
                        { name: 'ETL Pipelines Design', level: '', brand: 'brand-orange' },
                        { name: 'Git & GitHub', level: '', brand: 'brand-github' }
                    ]
                }
            ]
        }
    };

    /* ==========================================
       PROJECT DETAILED DATABASE (FROM 3 CVs)
       ========================================== */
    const projectsData = {
        // --- SOFTWARE ENGINEER PROJECTS ---
        'swe-1': {
            title: 'Social Network Mobile App',
            badge: 'SWE | Mobile App',
            badgeClass: 'badge-swe',
            time: 'Nov 2025 – Dec 2025',
            desc: 'A native Android social media application built using Clean Architecture (MVVM) and modern development standards. Focuses on instant messaging, local caching, and offline capabilities.',
            techs: ['Java', 'SQLite (Room)', 'Firebase Suite', 'Cloudinary API', 'Glide', 'Android Studio', 'MVVM & Repository'],
            bullets: [
                'Built a native Android social app spanning 18 screens and 11 feature modules (auth, post, chat, search, follow); deployed to 20+ test users for real-world validation.',
                'Received a grade of 9.5/10 from UEH instructors for well-structured MVVM + Repository architecture and reliable offline-first local caching with Room.',
                'Managed async media uploads and image rendering via Cloudinary and Glide, resolving all rendering latency issues found during user testing.'
            ],
            links: [
                { text: 'View GitHub', url: 'https://github.com/Ngyn05', type: 'github' },
                { text: 'Live Demo', url: 'https://github.com/Ngyn05', type: 'demo' }
            ]
        },
        'swe-2': {
            title: 'E-Commerce Platform (Apple Store Clone)',
            badge: 'SWE | Web Dev',
            badgeClass: 'badge-swe',
            time: 'Mar 2025 – May 2025',
            desc: 'A modular framework-free Node.js e-commerce platform designed following the MVC pattern to master HTTP requests and custom route mapping.',
            techs: ['HTML/CSS/JS', 'Node.js', 'Bootstrap', 'PostgreSQL', 'Supabase', 'Bcrypt', 'Client-sessions'],
            bullets: [
                'Developed a framework-free Node.js web app with 7 custom routers and 21 REST-style endpoints, covering the full customer checkout and order flow.',
                'Designed a normalized PostgreSQL schema with 11 tables to track inventory, transaction history, and user roles; verified data integrity under concurrent checkout scenarios.',
                'Built an admin panel for inventory management, cutting manual product update time by 95%.'
            ],
            links: [
                { text: 'View GitHub', url: 'https://github.com/Ngyn05', type: 'github' },
                { text: 'Live Demo', url: 'https://github.com/Ngyn05', type: 'demo' }
            ]
        },
        'swe-3': {
            title: 'Ride-Hailing Web App',
            badge: 'SWE | Web Dev',
            badgeClass: 'badge-swe',
            time: 'Jan 2025 – Mar 2025',
            desc: 'A modular ride-hailing web platform developed using Python and Flask, utilizing Leaflet.js interactive maps and SQLAlchemy transactions.',
            techs: ['Python', 'Flask', 'SQLAlchemy', 'SQLite', 'Leaflet.js API', 'Bootstrap', 'HTML/CSS/JS'],
            bullets: [
                'Built a modular Flask app structured across 7 Blueprints, implementing end-to-end customer-driver booking workflows with 8+ core database entities.',
                'Prevented race conditions in concurrent bookings by wrapping critical operations in SQLAlchemy transactions, ensuring reliable driver-customer matching.',
                'Integrated Leaflet.js interactive maps and real-time fare estimation, improving user experience and earning a final project score of 9.0/10.'
            ],
            links: [
                { text: 'View GitHub', url: 'https://github.com/Ngyn05', type: 'github' }
            ]
        },

        // --- BUSINESS ANALYST PROJECTS ---
        'ba-1': {
            title: 'Food Delivery Web App - Agile/Scrum Project',
            badge: 'BA | Scrum Master',
            badgeClass: 'badge-ba',
            time: 'May 2026 - June 2026',
            desc: 'An Agile/Scrum development project where I acted as Team Leader and Scrum Master to elicit requirements, manage the product backlog, and automate workflows.',
            techs: ['Agile/Scrum', 'Requirements Management', 'Trello Automation', 'Supabase', 'PostgreSQL', 'Process Retrospectives'],
            bullets: [
                'Decomposed and managed the backlog into 9 User Stories (US-01 to US-09, 36 Story Points) with full Acceptance Criteria and Definition of Done, closing all 3 micro-sprints at 100% DoD compliance with zero unfinished scope.',
                'Configured the Trello workflow with WIP limits, 6 custom labels, and automated rules, sustaining a 12 Story Points/sprint average velocity (13 -> 8 -> 15) and a 1.33-day average cycle time per feature across 9 stories.',
                'Designed and built relational database schemas (PostgreSQL on Supabase) covering user authentication, menu catalogs, shopping cart, and order transactions, supporting the full purchase-to-payment flow.',
                'Ran 3 sprint retrospectives that surfaced and resolved 2 process bottlenecks - a Frontend/Backend data-schema mismatch in Sprint 1 and late-stage testing in Sprint 2 - codifying fixes (schema freeze before coding, test-as-you-build) into team practice for the rest of the project.'
            ],
            links: [
                { text: 'View Report', url: 'https://drive.google.com/drive/folders/1alofs8ZcdMchaqR3rMlXH-zuv_9xcRxV?usp=sharing', type: 'report' },
                { text: 'Trello Board', url: 'https://trello.com', type: 'trello' }
            ]
        },
        'ba-2': {
            title: 'SBOYS Ride-Hailing System Analysis & Design',
            badge: 'BA | System Design',
            badgeClass: 'badge-ba',
            time: 'Jan 2025 - Mar 2025',
            desc: 'A complete system analysis and design project for a ride-hailing system, translating business ideas into comprehensive SRS specs and UML system diagrams.',
            techs: ['Requirements Elicitation', 'As-Is/To-Be Analysis', 'UML Modeling', 'SRS Specification', 'ERD Design', 'Figma Wireframing'],
            bullets: [
                'Led requirements elicitation through competitor benchmarking (Grab, Be) and 20 structured interviews/surveys (12 customers, 8 drivers) via direct interviews and Google Forms, synthesizing findings into an As-Is/To-Be process map that identified 5 recurring pain points: GPS accuracy, promotions, account management, dispatch reliability, and the rating system.',
                'Specified 11 core use cases across 3 actors - Customer (booking, promotions, ratings), Driver (trip management, balance), Administrator (accounts, promotions) - each documented with pre/post-conditions, exception flows, and linked activity/sequence diagrams in a full SRS.',
                'Modeled the system end-to-end through 45 UML and ERD diagrams (use case, activity, sequence, class, and 3-level data models), reviewed and approved by the supervising lecturer.',
                'Designed conceptual, physical, and relational database schemas with referential integrity, and developed 25 functional UI screens for customer, driver, and administrator modules based on the defined system requirements.'
            ],
            links: [
                { text: 'View Report', url: 'https://drive.google.com/drive/folders/1alofs8ZcdMchaqR3rMlXH-zuv_9xcRxV?usp=sharing', type: 'report' },
                { text: 'UML Specs', url: 'https://drive.google.com/drive/folders/1alofs8ZcdMchaqR3rMlXH-zuv_9xcRxV?usp=sharing', type: 'uml' }
            ]
        },

        // --- DATA ANALYST PROJECTS ---
        'da-1': {
            title: 'Retail Sales & Supply Chain Analytics (Superstore)',
            badge: 'DA | Data Viz',
            badgeClass: 'badge-da',
            time: 'Feb 2026 – Mar 2026',
            desc: 'Analyzed transaction datasets of Sample Superstore using MS Excel and Tableau to identify profit leaks, segment sales performance, and optimize logistics.',
            techs: ['Tableau Desktop', 'MS Excel', 'Data ETL', 'Data Modeling', 'Cohort Analysis'],
            bullets: [
                'Enriched the transaction dataset with 4 derived variables (Age, Delivery Days, Cost, Profit Ratio) in MS Excel to enable deeper segmentation of sales and delivery performance.',
                'Designed 4 Tableau dashboards (Business Overview, Customer, Product Insights, Operations & Delivery) covering KPI trends, geographic sales distribution, and channel comparisons.',
                'Built a Sales-Profit Matrix and a Top-10 product ranking to flag high-performing vs. loss-making products by category, and surfaced return-rate and delivery-day patterns by region to support inventory and fulfillment decisions.'
            ],
            links: [
                { text: 'View Report', url: 'https://drive.google.com/drive/folders/1alofs8ZcdMchaqR3rMlXH-zuv_9xcRxV?usp=sharing', type: 'report' }
            ]
        },
        'da-2': {
            title: 'Global & E-commerce Sales Cohort Analytics',
            badge: 'DA | BI Analytics',
            badgeClass: 'badge-da',
            time: 'Sep 2025 – Oct 2025',
            desc: 'Modeled Star-Schema and ETL pipelines in Power BI to analyze global sales data ($12.64M+) and e-commerce transactions, replacing manual reporting effort by 80%.',
            techs: ['Power BI', 'DAX Formulas', 'Power Query ETL', 'Star-Schema Modeling', 'Data Analytics'],
            bullets: [
                'The retail sales operations lacked centralized, automated tracking of KPIs across regions and segments, causing manual data reconciliation errors and delays in weekly business reviews.',
                'Modeled an optimized Star-Schema connecting Sales, Products, Customers, and Geography; automated ETL pipelines in Power Query; authored 30+ complex DAX measures (YoY growth, rolling averages, YTD, and Cohort analysis).',
                'Eliminated 80% of manual reporting efforts, processed $12.64M+ in global sales data and $438K in e-commerce transactions, delivering data-driven insights to key stakeholders and enabling leadership to optimize product portfolios by identifying growth drivers (Consumer segment contributing 51.48%) and unprofitable items.'
            ],
            links: [
                { text: 'View Report', url: 'https://drive.google.com/drive/folders/1pLeBSTm-sYvHU3Qlb-SWSbedMG9uFfy-?usp=sharing', type: 'report' }
            ]
        },
        'da-3': {
            title: 'Marketing & Sales Automation Platform – StudyHub',
            badge: 'DA | Automation',
            badgeClass: 'badge-da',
            time: 'Mar 2026 – Apr 2026',
            desc: 'Utilized GA4, Celonis Process Mining, and Streak CRM to build an automated lead qualification pipeline and analyze marketing funnel bottlenecks.',
            techs: ['HTML/CSS/JS', 'PostgreSQL', 'Google Analytics 4', 'Streak CRM', 'Celonis Process Mining', 'Supabase'],
            bullets: [
                'Developed the web frontend using HTML/CSS/JS on GitHub Pages and configured a Supabase (PostgreSQL) database with optimized primary/foreign keys and Row Level Security (RLS) policies.',
                'Extracted digital interaction event logs using GA4; applied Process Mining via Celonis to construct interactive process maps, identifying a 28% bounce rate on the landing page and 84% cart abandonment due to mandatory login barriers and page latency.',
                'Cleaned and deduplicated a 661-lead student dataset in Excel and built an automated Streak CRM pipeline (New Lead → Registered) with Mail Merge email campaigns, recommending features like Guest Checkout and interactive Smart Mock Tests.'
            ],
            links: [
                { text: 'View Report', url: 'https://drive.google.com/drive/folders/1pLeBSTm-sYvHU3Qlb-SWSbedMG9uFfy-?usp=sharing', type: 'report' }
            ]
        }
    };

    /* ==========================================
       SINGLE PAGE APP (SPA) ROUTING & SWITCHING
       ========================================== */
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section-pane');
    const navMenuBar = document.getElementById('nav-menu-bar');
    const mobileToggle = document.getElementById('btn-mobile-toggle');

    function switchSection(targetId) {
        const cleanId = targetId.startsWith('#') ? targetId.slice(1) : targetId;

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${cleanId}`) {
                link.classList.add('active');
            }
        });

        sections.forEach(section => {
            section.classList.remove('active');
        });

        const targetSection = document.getElementById(cleanId);
        if (targetSection) {
            targetSection.classList.add('active');
        }

        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            switchSection(targetId);

            if (navMenuBar && navMenuBar.classList.contains('open')) {
                navMenuBar.classList.remove('open');
                if (mobileToggle) {
                    mobileToggle.querySelector('i').className = 'fa-solid fa-bars';
                }
            }
        });
    });

    document.addEventListener('click', (e) => {
        const trigger = e.target.closest('.nav-trigger');
        if (trigger) {
            e.preventDefault();
            const targetId = trigger.getAttribute('data-target');
            switchSection(targetId);
        }
    });

    if (mobileToggle && navMenuBar) {
        mobileToggle.addEventListener('click', () => {
            navMenuBar.classList.toggle('open');
            const icon = mobileToggle.querySelector('i');
            if (navMenuBar.classList.contains('open')) {
                icon.className = 'fa-solid fa-xmark';
            } else {
                icon.className = 'fa-solid fa-bars';
            }
        });
    }

    /* ==========================================
       DYNAMIC CONTENT SYNCING & RENDERING SYSTEM
       ========================================== */
    const roleBtns = document.querySelectorAll('.role-btn');
    
    const heroSubtitle = document.querySelector('.hero-subtitle');
    const heroDesc = document.querySelector('.hero-desc');
    const floatGpaNum = document.querySelector('.badge-gpa .badge-num');
    const gpaContainer = document.querySelector('.badge-gpa');
    
    const focusBadgesContainer = document.querySelector('.info-group:nth-child(1) .info-badges');
    const strengthBadgesContainer = document.querySelector('.info-group:nth-child(3) .info-badges');
    const btnCvDownloadMain = document.getElementById('btn-cv-download-main');

    const courseworkBox = document.getElementById('relevant-coursework-box');
    const courseworkList = document.getElementById('coursework-list');
    const skillsContainer = document.getElementById('skills-container');

    // Renders the specific skills groups layout for selected role
    function renderRoleSkills(skillsGroups, animate = true) {
        if (!skillsContainer) return;

        if (animate) {
            skillsContainer.style.opacity = '0';
            skillsContainer.style.transform = 'translateY(10px)';
            skillsContainer.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
        }

        setTimeout(() => {
            let html = '';
            skillsGroups.forEach(group => {
                let itemsHtml = group.items.map(item => {
                    return `
                        <span class="skill-badge">
                            <i class="${getBrandIconClass(item.brand)}"></i> 
                            ${item.name}
                        </span>
                    `;
                }).join('');

                html += `
                    <div class="skills-group-card glass-effect">
                        <h3><i class="${group.icon}"></i> ${group.category}</h3>
                        <div class="skills-badge-container">
                            ${itemsHtml}
                        </div>
                    </div>
                `;
            });

            skillsContainer.innerHTML = html;

            if (animate) {
                setTimeout(() => {
                    skillsContainer.style.opacity = '1';
                    skillsContainer.style.transform = 'translateY(0)';
                }, 50);
            }
        }, animate ? 250 : 0);
    }

    // Maps custom classes to FA brand icon classes
    function getBrandIconClass(customBrand) {
        const iconMap = {
            'brand-java': 'fa-brands fa-java brand-java',
            'brand-python': 'fa-brands fa-python brand-python',
            'brand-node': 'fa-brands fa-node-js brand-node',
            'brand-php': 'fa-brands fa-php brand-php',
            'brand-microsoft': 'fa-brands fa-microsoft brand-microsoft',
            'brand-html': 'fa-brands fa-html5 brand-html',
            'brand-javascript': 'fa-brands fa-js brand-javascript',
            'brand-cyan': 'fa-solid fa-code brand-cyan',
            'brand-typescript': 'fa-brands fa-js brand-typescript',
            'brand-postgresql': 'fa-solid fa-database brand-postgresql',
            'brand-firebase': 'fa-solid fa-fire brand-firebase',
            'brand-mysql': 'fa-solid fa-database brand-mysql',
            'brand-mongodb': 'fa-solid fa-leaf brand-mongodb',
            'brand-sqlite': 'fa-solid fa-database brand-sqlite',
            'brand-github': 'fa-brands fa-github brand-github',
            'brand-vscode': 'fa-solid fa-code brand-vscode',
            'brand-android': 'fa-brands fa-android brand-android',
            'brand-supabase': 'fa-solid fa-bolt brand-supabase',
            'brand-orange': 'fa-solid fa-palette brand-orange',
            'brand-powerbi': 'fa-solid fa-chart-column brand-powerbi',
            'brand-tableau': 'fa-solid fa-chart-line brand-tableau',
            'brand-excel': 'fa-regular fa-file-excel brand-excel',
            'brand-trello': 'fa-brands fa-trello brand-trello'
        };
        return iconMap[customBrand] || 'fa-solid fa-circle';
    }

    function updateRoleContent(roleKey, animate = true) {
        const data = rolesData[roleKey];
        if (!data) return;

        const mainContainer = document.querySelector('.hero-text-block');
        
        if (animate && mainContainer) {
            mainContainer.classList.add('fade-out-transition');
            gpaContainer.classList.add('fade-out-transition');
            if (courseworkBox) courseworkBox.classList.add('fade-out-transition');
        }

        setTimeout(() => {
            // 1. Update Title and Bio
            if (heroSubtitle) heroSubtitle.textContent = data.title;
            if (heroDesc) {
                heroDesc.innerHTML = data.profile;
            }
            
            // 2. Update GPA
            if (floatGpaNum) floatGpaNum.textContent = data.gpa;
            
            // 3. Update Focus Badges
            if (focusBadgesContainer) {
                focusBadgesContainer.innerHTML = data.focus.map(f => `<span class="badge-tag tag-${roleKey}">${f}</span>`).join('');
            }
            
            // 4. Update Strength Badges
            if (strengthBadgesContainer) {
                strengthBadgesContainer.innerHTML = data.strengths.map(s => `<span class="badge-tag">${s}</span>`).join('');
            }
            
            // 5. Update Main CV Download Button
            if (btnCvDownloadMain) {
                btnCvDownloadMain.setAttribute('href', data.cvFile);
                btnCvDownloadMain.innerHTML = `<i class="fa-solid fa-download"></i> ${data.cvLabel}`;
            }

            // 6. Update Relevant Coursework
            if (courseworkBox) {
                if (data.coursework) {
                    courseworkBox.style.display = 'block';
                    if (courseworkList) courseworkList.textContent = data.coursework;
                } else {
                    courseworkBox.style.display = 'none';
                }
            }

            // 7. Auto Filter Projects matching this Role
            autoFilterProjectsByRole(roleKey);

            // 8. Render specific skills groups layout for selected role
            renderRoleSkills(data.skillsGroups, animate);

            // Remove animation classes
            if (animate && mainContainer) {
                mainContainer.classList.remove('fade-out-transition');
                mainContainer.classList.add('fade-in-transition');
                gpaContainer.classList.remove('fade-out-transition');
                gpaContainer.classList.add('fade-in-transition');
                if (courseworkBox) {
                    courseworkBox.classList.remove('fade-out-transition');
                    courseworkBox.classList.add('fade-in-transition');
                }

                setTimeout(() => {
                    mainContainer.classList.remove('fade-in-transition');
                    gpaContainer.classList.remove('fade-in-transition');
                    if (courseworkBox) courseworkBox.classList.remove('fade-in-transition');
                }, 400);
            }
        }, animate ? 300 : 0);
    }

    function autoFilterProjectsByRole(roleKey) {
        const filterMap = {
            'swe': 'swe',
            'ba': 'ba',
            'da': 'da'
        };

        const filterVal = filterMap[roleKey];
        const cardsToFilter = document.querySelectorAll('.project-card');

        cardsToFilter.forEach(card => {
            const category = card.getAttribute('data-category');
            if (category === filterVal) {
                card.classList.remove('hidden');
                card.style.animation = 'paneFadeIn 0.35s forwards cubic-bezier(0.25, 1, 0.5, 1)';
            } else {
                card.classList.add('hidden');
            }
        });
    }

    // Attach click events to Role Buttons (both on Segmented controls or floating controls)
    roleBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const selectedRole = btn.getAttribute('data-role');
            localStorage.setItem('selectedRole', selectedRole);

            // Sync active class across all duplicate selectors
            roleBtns.forEach(b => {
                if (b.getAttribute('data-role') === selectedRole) {
                    b.classList.add('active');
                } else {
                    b.classList.remove('active');
                }
            });

            updateRoleContent(selectedRole);
        });
    });

    // Initialize Role Switcher state (load from localStorage or default to swe)
    const savedRole = localStorage.getItem('selectedRole') || 'swe';
    roleBtns.forEach(b => {
        if (b.getAttribute('data-role') === savedRole) {
            b.classList.add('active');
        } else {
            b.classList.remove('active');
        }
    });
    updateRoleContent(savedRole, false); // No animation on initial page load

    /* ==========================================
       MODAL OPEN / CLOSE LOGIC
       ========================================== */
    const modalOverlay = document.getElementById('project-modal');
    const modalBody = document.getElementById('modal-body');
    const modalClose = document.getElementById('modal-close');
    const projectCards = document.querySelectorAll('.project-card.click-trigger');

    function openProjectModal(projectId) {
        const data = projectsData[projectId];
        if (!data) return;

        let techsHtml = data.techs.map(t => `<span>${t}</span>`).join('');
        let bulletsHtml = data.bullets.map(b => `<li>${b}</li>`).join('');
        
        let actionButtonsHtml = '';
        data.links.forEach(l => {
            let iconClass = 'fa-solid fa-link';
            if (l.type === 'github') iconClass = 'fa-brands fa-github';
            if (l.type === 'trello') iconClass = 'fa-brands fa-trello';
            if (l.type === 'demo' || l.type === 'uml' || l.type === 'report') iconClass = 'fa-solid fa-arrow-up-right-from-square';

            actionButtonsHtml += `<a href="${l.url}" target="_blank" class="btn btn-secondary"><i class="${iconClass}"></i> ${l.text}</a>`;
        });

        modalBody.innerHTML = `
            <div class="modal-project-header">
                <div class="modal-project-badge-row">
                    <span class="project-badge ${data.badgeClass}">${data.badge}</span>
                </div>
                <h3 class="modal-title">${data.title}</h3>
                <p class="modal-time"><i class="fa-regular fa-calendar"></i> ${data.time}</p>
            </div>
            
            <p class="modal-project-desc">${data.desc}</p>
            
            <h4 style="font-size: 0.95rem; margin-bottom: 12px; color: var(--accent-cyan);">Key Accomplishments</h4>
            <ul class="modal-project-bullets">
                ${bulletsHtml}
            </ul>
            
            <h4 style="font-size: 0.95rem; margin-bottom: 12px; color: var(--accent-cyan);">Technologies & Tools</h4>
            <div class="modal-tech-tags">
                ${techsHtml}
            </div>
            
            ${actionButtonsHtml ? `<div class="modal-action-buttons">${actionButtonsHtml}</div>` : ''}
        `;

        modalOverlay.classList.add('open');
        document.body.style.overflow = 'hidden';
    }

    function closeProjectModal() {
        modalOverlay.classList.remove('open');
        document.body.style.overflow = '';
    }

    // Project card click listener
    projectCards.forEach(card => {
        card.addEventListener('click', () => {
            const projectId = card.getAttribute('data-project-id');
            openProjectModal(projectId);
        });
    });

    if (modalClose) {
        modalClose.addEventListener('click', closeProjectModal);
    }

    if (modalOverlay) {
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) {
                closeProjectModal();
            }
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modalOverlay && modalOverlay.classList.contains('open')) {
            closeProjectModal();
        }
    });

    /* ==========================================
       DYNAMIC HEADER EFFECTS ON SCROLL
       ========================================== */
    const header = document.querySelector('.main-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
});
