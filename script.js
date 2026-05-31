document.addEventListener('DOMContentLoaded', () => {
    
    /* ==========================================
       SINGLE PAGE APP (SPA) ROUTING & SWITCHING
       ========================================== */
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section-pane');

    function switchSection(targetId) {
        const cleanId = targetId.startsWith('#') ? targetId.slice(1) : targetId;

        // Sync active state of navigation links
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${cleanId}`) {
                link.classList.add('active');
            }
        });

        // Hide all sections, and then display active pane
        sections.forEach(section => {
            section.classList.remove('active');
        });

        const targetSection = document.getElementById(cleanId);
        if (targetSection) {
            targetSection.classList.add('active');
        }

        // Auto scroll to top of page
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }

    // Nav Menu links click listener
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            switchSection(targetId);

            // Close mobile menu if open
            if (navMenuBar.classList.contains('open')) {
                navMenuBar.classList.remove('open');
                mobileToggle.querySelector('i').className = 'fa-solid fa-bars';
            }
        });
    });

    // Custom triggers (e.g., CTA buttons)
    const customTriggers = document.querySelectorAll('.nav-trigger');
    customTriggers.forEach(trigger => {
        trigger.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = trigger.getAttribute('data-target');
            switchSection(targetId);
        });
    });

    /* ==========================================
       MOBILE NAVIGATION MENU
       ========================================== */
    const mobileToggle = document.getElementById('btn-mobile-toggle');
    const navMenuBar = document.getElementById('nav-menu-bar');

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
       PROJECT DETAILED DATABASE (JS OBJECT)
       ========================================== */
    const projectsData = {
        '1': {
            title: 'Social Network Mobile App',
            badge: 'Mobile App',
            badgeClass: 'text-accent-blue',
            time: 'Nov 2025 - Dec 2025',
            desc: 'A native Android social media application built using clean architecture and modern development standards. Focuses on seamless instant messaging, notifications, and offline capability.',
            techs: ['Java', 'Room DB', 'SQLite', 'Firebase Auth', 'Firestore', 'Realtime DB', 'FCM', 'Cloudinary API', 'Glide', 'Android Studio'],
            bullets: [
                'Developed a native Android social media application using Java and clean architecture, implementing Room Database (SQLite) for local caching and offline capabilities.',
                'Integrated Firebase suite (Authentication, Firestore, Realtime Database) to enable secure user authentication, instant messaging, and Firebase Cloud Messaging (FCM) for real-time push notifications.',
                'Utilized Cloudinary API for cloud-based media storage and image optimization, combined with Glide library to ensure smooth image loading and optimize application performance.'
            ],
            github: 'https://github.com/Ngyn05',
            demo: 'https://github.com/Ngyn05'
        },
        '2': {
            title: 'E-commerce Apple Store Website',
            badge: 'Web Dev',
            badgeClass: 'text-accent-purple',
            time: 'Mar 2025 - May 2025',
            desc: 'A modular e-commerce website designed following the MVC pattern. It was built from scratch without external web frameworks to master HTTP requests and custom route mapping.',
            techs: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Bootstrap', 'PostgreSQL', 'Supabase', 'Bcrypt', 'Client-sessions', 'VS Code'],
            bullets: [
                'Engineered a modular e-commerce website using raw Node.js (without external web frameworks) following the MVC pattern to master HTTP request handling and custom routing.',
                'Integrated Supabase (PostgreSQL) as the backend database to efficiently manage product catalogs, synchronize shopping carts, and process customer orders.',
                'Secured user access using Bcrypt for password hashing and Client-sessions for session management, while designing a comprehensive Admin Dashboard to manage inventory and sales.'
            ],
            github: 'https://github.com/Ngyn05',
            demo: 'https://github.com/Ngyn05'
        },
        '3': {
            title: 'Ride-Hailing Web Application',
            badge: 'Web Dev',
            badgeClass: 'text-accent-blue',
            time: 'Jan 2025 - Mar 2025',
            desc: 'A responsive web application for booking trips, estimating fares, and managing accounts. Organized using modular Flask Blueprints for clean code design.',
            techs: ['Python', 'Flask', 'SQLAlchemy', 'SQLite', 'Leaflet API', 'Bootstrap', 'Flask-Login', 'HTML/CSS/JS'],
            bullets: [
                'Developed a responsive ride-hailing web application using the Flask (Python) framework, structuring the codebase with Flask Blueprints for high modularity and maintainability.',
                'Designed a relational database schema using SQLAlchemy ORM (SQLite) to handle complex data relationships between customers, drivers, vehicles, rides, and invoices.',
                'Implemented core business workflows including ride booking, automated fare estimation, promo code application, trip feedback, and role-based access control via Flask-Login.'
            ],
            github: 'https://github.com/Ngyn05',
            demo: null
        },
        '4': {
            title: 'Marketing Data Analysis - Sample Superstore',
            badge: 'Data Viz',
            badgeClass: 'text-accent-emerald',
            time: 'Feb 2026 - Mar 2026',
            desc: 'A comprehensive data analysis project examining marketing performances for a major superstore. Delivered visual reports to identify profit leakages and optimize logistics.',
            techs: ['Tableau Desktop', 'Microsoft Excel', 'Data Cleaning', 'Data Modeling', 'Team Leadership'],
            bullets: [
                'Led a 3-member team to engineer 4 new variables and design 4 interactive Tableau dashboards (Sales, ROI, Operations, Regional Trends).',
                'Delivered data-driven reports providing actionable insights for regional distribution and supply chain optimization.',
                'Cleaned, restructured, and processed raw customer transaction records on Excel and Tableau to eliminate null and invalid records.'
            ],
            github: null,
            demo: 'https://drive.google.com/drive/folders/1alofs8ZcdMchaqR3rMlXH-zuv_9xcRxV?usp=sharing'
        },
        '5': {
            title: 'Sales Performance Dashboards',
            badge: 'BI Dev',
            badgeClass: 'text-accent-emerald',
            time: 'Sep 2025 - Oct 2025',
            desc: 'Developed transactional e-commerce business intelligence dashboards in Power BI. Processes complex data models to monitor operations KPIs.',
            techs: ['Power BI', 'DAX', 'Power Query ETL', 'Data Modeling', 'Star Schema'],
            bullets: [
                'Developed interactive Power BI dashboards using DAX and data modeling techniques to analyze sales performance, customer behavior, and e-commerce KPIs.',
                'Cleaned and transformed multi-table transactional datasets to improve reporting accuracy via Power Query ETL processes.',
                'Constructed a Star Schema database model to optimize dashboard rendering times and enhance DAX query execution speed.'
            ],
            github: null,
            demo: 'https://drive.google.com/drive/folders/1pLeBSTm-sYvHU3Qlb-SWSbedMG9uFfy-?usp=sharing'
        },
        '6': {
            title: 'Ride-Hailing System Analysis',
            badge: 'Analysis',
            badgeClass: 'text-accent-orange',
            time: 'Jan 2025 - Mar 2025',
            desc: 'System analysis, requirements gathering, and data modeling phase for a modern ride-hailing app, aligning stakeholders with developer blueprints.',
            techs: ['UML Modeling', 'SRS Specification', 'Requirements Gathering', 'Process Mapping', 'System Design'],
            bullets: [
                'Led the system analysis phase for a ride-hailing platform by gathering business requirements, stakeholder interviews, and analyzing user needs.',
                'Created software requirements specification (SRS) documentation, UML diagrams (including Use Case, Sequence, and Class Diagrams), and business process models.',
                'Designed optimized system workflows mapping passenger booking requests, driver dispatching, fare calculations, and digital wallet payment gateways.'
            ],
            github: null,
            demo: null
        }
    };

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
        if (data.github) {
            actionButtonsHtml += `<a href="${data.github}" target="_blank" class="btn btn-primary"><i class="fa-brands fa-github"></i> View GitHub</a>`;
        }
        if (data.demo) {
            actionButtonsHtml += `<a href="${data.demo}" target="_blank" class="btn btn-secondary"><i class="fa-solid fa-arrow-up-right-from-square"></i> Live Demo</a>`;
        }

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
        if (e.key === 'Escape' && modalOverlay.classList.contains('open')) {
            closeProjectModal();
        }
    });

    /* ==========================================
       CV DROPDOWN CLOSE ON CLICK OUTSIDE
       ========================================== */
    const cvDropdown = document.querySelector('.cv-download-dropdown');
    const dropdownMenu = document.getElementById('cv-dropdown-menu');
    const dropdownTrigger = document.getElementById('btn-cv-download');

    if (cvDropdown && dropdownMenu && dropdownTrigger) {
        dropdownTrigger.addEventListener('click', (e) => {
            e.stopPropagation();
            const isMenuOpen = dropdownMenu.style.display === 'flex';
            dropdownMenu.style.display = isMenuOpen ? 'none' : 'flex';
        });

        document.addEventListener('click', (e) => {
            if (!cvDropdown.contains(e.target)) {
                dropdownMenu.style.display = 'none';
            }
        });
    }

    /* ==========================================
       DYNAMIC PROJECT FILTER
       ========================================== */
    const filterButtons = document.querySelectorAll('.filter-btn');
    const cardsToFilter = document.querySelectorAll('.project-card');

    if (filterButtons.length > 0 && cardsToFilter.length > 0) {
        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                // Sync active state of buttons
                filterButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const filterValue = btn.getAttribute('data-filter');

                cardsToFilter.forEach(card => {
                    const category = card.getAttribute('data-category');
                    if (filterValue === 'all' || category === filterValue) {
                        card.classList.remove('hidden');
                        card.style.animation = 'paneFadeIn 0.35s forwards cubic-bezier(0.25, 1, 0.5, 1)';
                    } else {
                        card.classList.add('hidden');
                    }
                });
            });
        });
    }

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
