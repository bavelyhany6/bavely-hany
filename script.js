// ============================================
// NAVIGATION
// ============================================
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

function closeMenu() {
    navMenu.classList.remove('active');
    navToggle.classList.remove('active');
    navToggle.setAttribute('aria-expanded', 'false');
}

window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
});

navToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('active');
    navToggle.classList.toggle('active', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
});

navLinks.forEach(link => link.addEventListener('click', closeMenu));
document.querySelectorAll('.nav-cta-item a').forEach(link => link.addEventListener('click', closeMenu));

// Smooth scroll for in-page links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// ============================================
// PORTFOLIO DATA
// ============================================
function isCoverImage(filename) {
    const name = filename.substring(0, filename.lastIndexOf('.')).toLowerCase();
    return name === 'cover';
}

function getProjectImages(folderPath, imageFiles) {
    return imageFiles
        .filter(file => !isCoverImage(file))
        .map(file => `${folderPath}/${file}`)
        .sort((a, b) => {
            const numA = parseInt(a.match(/\/(\d+)\.[a-z]+$/i)?.[1] || '999', 10);
            const numB = parseInt(b.match(/\/(\d+)\.[a-z]+$/i)?.[1] || '999', 10);
            return numA - numB;
        });
}

const portfolioData = {
    "AI Ads": [
        {
            id: "mahfouz_video1",
            title: "Mahfouz — AI Ad Video 01",
            videos: ["images/ai_videos/mahfouz-ai-01.mp4"],
            poster: "images/ai_videos/mahfouz-ai-01.webp",
            badge: "AI-assisted",
            images: [],
            role: "Creative direction & AI video",
            tools: "AI video generation, Adobe After Effects",
            description: "AI-assisted ad video for Mahfouz. Produced with AI video generation and finished in Adobe After Effects."
        },
        {
            id: "grasse",
            title: "Grasse Perfume — The Kingdom AI Ad",
            videos: ["images/ai_videos/grasse-the-kingdom.mp4"],
            poster: "images/ai_videos/grasse-the-kingdom.webp",
            posterPosition: "50% 65%",
            badge: "AI-assisted",
            images: [],
            role: "Creative direction & AI video",
            tools: "AI image and video generation",
            description: "Vertical AI-assisted reel for The Kingdom, a Grasse Perfume fragrance made for Saudi Founding Day. The scent is told through orange blossom, saffron and old mud-brick walls."
        },
        {
            id: "jonier_silver",
            title: "Jonier Silver — AI Ad Video",
            videos: ["images/ai_videos/jonier-silver.mp4"],
            poster: "images/ai_videos/jonier-silver.webp",
            badge: "AI-assisted",
            images: [],
            role: "Creative direction & AI video",
            tools: "AI image and video generation",
            description: "AI-assisted ad video for Jonier Silver's new fine jewellery collection, made for social feeds."
        },
        {
            id: "mahfouz_video2",
            title: "Mahfouz — AI Ad Video 02",
            videos: ["images/ai_videos/mahfouz-ai-02.mp4"],
            poster: "images/ai_videos/mahfouz-ai-02.webp",
            badge: "AI-assisted",
            images: [],
            role: "Creative direction & AI video",
            tools: "AI video generation, Adobe After Effects",
            description: "A second AI-assisted ad video for Mahfouz, built for social feeds. Produced with AI video generation and finished in Adobe After Effects."
        }
    ],
    "Key Visuals": [
        {
            id: "shaheen",
            title: "Shaheen Al Bawadi — Campaign Key Visuals",
            coverImage: "images/key_visuals/shaheen/cover.webp",
            images: getProjectImages("images/key_visuals/shaheen", ["01.webp", "02.webp", "03.webp", "04.webp", "05.webp", "06.webp", "07.webp", "08.webp", "09.webp", "10.webp", "11.webp", "12.webp", "13.webp", "14.webp", "15.webp", "16.webp", "17.webp", "18.webp", "19.webp", "20.webp", "21.webp", "22.webp", "23.webp"
            ]),
            role: "Art Director & Designer",
            tools: "Adobe Photoshop, AI image generation",
            description: "Campaign key visuals for Shaheen Al Bawadi roastery, built around 80 years of roasting: product hero shots, carousels and a playful character series, one for each nut."
        },
        {
            id: "gopay",
            title: "IFS & GoPay — Campaign Key Visuals",
            coverImage: "images/key_visuals/gopay/cover.webp",
            images: getProjectImages("images/key_visuals/gopay", ["01.webp", "02.webp", "03.webp", "04.webp", "05.webp", "06.webp", "07.webp", "08.webp", "09.webp", "10.webp"
            ]),
            role: "Art Director & Designer",
            tools: "Adobe Photoshop, AI image generation",
            description: "Campaign key visuals for GoPay, a billing and payment-collection platform, with IFS. Each post turns one everyday pain point, from chasing payments to re-entering data, into a single 3D visual."
        },
        {
            id: "trustpoint_national_day",
            title: "TrustPoint — Saudi National Day Offers",
            coverImage: "images/key_visuals/trustpoint_national_day/cover.webp",
            images: getProjectImages("images/key_visuals/trustpoint_national_day", ["01.webp", "02.webp", "03.webp", "04.webp", "05.webp", "06.webp", "07.webp"
            ]),
            role: "Art Director & Designer",
            tools: "Adobe Photoshop",
            description: "Saudi National Day campaign for TrustPoint: offer visuals with discount tiers, a website header and posts in the national day look."
        }
    ],
    "Brand Identity": [
        {
            id: "mahfouz_branding",
            title: "Mahfouz — Brand Identity",
            coverImage: "images/covers/mahfouz-brand.webp",
            images: getProjectImages("images/branding/mahfouz_branding", [
                "1.webp", "2.webp", "3.webp", "4.webp", "5.webp",
                "6.webp", "7.webp", "8.webp", "9.webp", "10.webp",
                "11.webp", "12.webp", "13.webp", "14.webp"
            ]),
            role: "Brand Designer",
            tools: "Adobe Creative Suite",
            description: "Brand identity for Mahfouz: logo, visual language and applications across the brand's touchpoints."
        },
        {
            id: "space",
            title: "Space Debris — Brand Identity",
            coverImage: "images/branding/space/cover.webp",
            images: getProjectImages("images/branding/space", [
                "1.webp", "2.webp", "3.webp", "4.webp", "5.webp",
                "6.webp", "7.webp", "8.webp", "9.webp", "10.webp", "11.webp"
            ]),
            role: "Brand Designer",
            tools: "Adobe Creative Suite",
            description: "A brand identity inspired by space: geometric logo elements, a deep celestial palette and applications across stationery and digital assets."
        },
        {
            id: "khairat_branding",
            title: "Khairat Oasis Farm — Brand Identity",
            coverImage: "images/branding/khairat_branding/cover.webp",
            images: getProjectImages("images/branding/khairat_branding", [
                "1.webp", "2.webp", "3.webp", "4.webp", "5.webp", "6.webp", "7.webp"
            ]),
            role: "Brand Designer",
            tools: "Adobe Creative Suite",
            description: "Brand identity for Khairat Oasis Farm: logo, typography, colour system and applications from business cards to packaging and digital assets."
        },
        {
            id: "mal_branding",
            title: "MAL — Brand Identity",
            coverImage: "images/branding/mal_branding/Cover.webp",
            images: getProjectImages("images/branding/mal_branding", [
                "1.webp", "2.webp", "3.webp", "4.webp", "5.webp",
                "6.webp", "7.webp", "8.webp", "b7ea08224240215.6807bc108c73a.webp"
            ]),
            role: "Brand Designer",
            tools: "Adobe Illustrator, Photoshop",
            description: "Corporate identity for MAL: logo mark, typography, colour palette and brand guidelines for print and digital."
        },
        {
            id: "animal1",
            title: "Logo Concept — Deer",
            coverImage: "images/branding/animal1/cover.webp",
            images: getProjectImages("images/branding/animal1", [
                "2.webp", "3.webp", "4.webp", "5.webp", "6.webp", "7.webp"
            ]),
            role: "Brand Designer",
            tools: "Adobe Illustrator, Photoshop",
            description: "An animal-inspired logo mark with its colour palette and applications across print and digital."
        },
        {
            id: "animal2",
            title: "Logo Concept — Gazelle",
            coverImage: "images/branding/animal2/cover.webp",
            images: getProjectImages("images/branding/animal2", [
                "2.webp", "3.webp", "4.webp", "5.webp", "6.webp", "7.webp"
            ]),
            role: "Brand Designer",
            tools: "Adobe Illustrator, Photoshop",
            description: "An animal-inspired emblem with its colour palette and applications across print and digital."
        }
    ],
    "Logo Animation": [
        {
            id: "logo_dr_tamer",
            title: "Dr. Tamer Onsy Dental Clinic",
            videos: ["images/logo_animation/dr-tamer.mp4"],
            poster: "images/logo_animation/dr-tamer.webp",
            images: [],
            role: "Motion Designer",
            tools: "Adobe After Effects",
            description: "Logo animation for Dr. Tamer Onsy Dental Clinic, with custom sound design. Designed and animated in Adobe After Effects."
        },
        {
            id: "logo_mahfouz",
            title: "Mahfouz",
            videos: ["images/logo_animation/mahfouz-02.mp4"],
            poster: "images/logo_animation/mahfouz-02.webp",
            images: [],
            role: "Motion Designer",
            tools: "Adobe After Effects",
            description: "Logo animation for Mahfouz, with custom sound design. Designed and animated in Adobe After Effects."
        },
        {
            id: "logo_upflow",
            title: "UpFlow Media",
            videos: ["images/logo_animation/upflow.mp4"],
            poster: "images/logo_animation/upflow.webp",
            images: [],
            role: "Motion Designer",
            tools: "Adobe After Effects",
            description: "Logo animation for UpFlow Media. Designed and animated in Adobe After Effects."
        }
    ],
    "Social Media": [
        {
            id: "positive_development",
            title: "Positive Development Association — Social Media",
            coverImage: "images/social_media/positive_development/cover.webp",
            images: getProjectImages("images/social_media/positive_development", ["01.webp", "02.webp", "03.webp", "04.webp", "05.webp", "06.webp", "07.webp", "08.webp", "09.webp", "10.webp", "11.webp", "12.webp", "13.webp"
            ]),
            role: "Social Media Designer",
            tools: "Adobe Photoshop",
            description: "Social media designs for the Positive Development Association in Saudi Arabia: awareness posts, seasonal greetings and campaign visuals in Arabic."
        },
        {
            id: "mahfouz_social",
            title: "Mahfouz — Social Media Campaign",
            coverImage: "images/covers/mahfouz-social.webp",
            images: getProjectImages("images/social_media/mahfouz", [
                "1.webp", "2.webp", "3.webp", "4.webp", "5.webp",
                "6.webp", "7.webp", "8.webp", "9.webp", "10.webp",
                "11.webp", "12.webp", "13.webp", "123.webp", "1234.webp"
            ]),
            role: "Social Media Designer",
            tools: "Adobe Creative Suite",
            description: "Campaign visuals and social media posts for Mahfouz: bold typography, strong product shots and layouts built to stop the scroll."
        },
        {
            id: "upflow_social",
            title: "UpFlow Media — Social Media",
            coverImage: "images/social_media/upflow/1.webp",
            images: getProjectImages("images/social_media/upflow", [
                "2.webp", "3.webp", "4.webp", "5.webp", "6.webp",
                "7.webp", "8.webp", "9.webp", "10.webp", "11.webp", "12.webp"
            ]),
            role: "Social Media Designer",
            tools: "Adobe Creative Suite",
            description: "Social media designs for UpFlow Media: clean layouts, a consistent colour system and a clear hierarchy that carries the brand's message across every post."
        },
        {
            id: "future_media",
            title: "Future Media — Social Media",
            coverImage: "images/covers/future-media.webp",
            images: getProjectImages("images/social_media/future_media", [
                "1.webp", "2.webp", "3.webp", "4.webp", "5.webp",
                "6.webp", "7.webp", "8.webp", "9.webp", "10.webp"
            ]),
            role: "Social Media Designer",
            tools: "Adobe Creative Suite",
            description: "Social media designs for Future Media in Oman, built around bold typography and strong single-image compositions."
        },
        {
            id: "khairat",
            title: "Khairat Oasis Farm — Social Media",
            coverImage: "images/social_media/khairat/cover.webp",
            images: getProjectImages("images/social_media/khairat", [
                "1.webp", "2.webp", "3.webp", "4.webp", "5.webp",
                "6.webp", "7.webp", "8.webp", "9.webp", "10.webp",
                "11.webp", "12.webp", "13.webp", "14.webp", "15.webp"
            ]),
            role: "Social Media Designer",
            tools: "Adobe Photoshop, After Effects",
            description: "Social media designs for Khairat Oasis Farm, from product posts to promotional graphics, with one consistent brand look."
        },
        {
            id: "trustpoint_social",
            title: "TrustPoint — Social Media",
            coverImage: "images/social_media/trustpoint/cover.webp",
            images: getProjectImages("images/social_media/trustpoint", ["01.webp", "02.webp", "03.webp", "04.webp", "05.webp", "06.webp", "07.webp", "08.webp", "09.webp", "10.webp"
            ]),
            role: "Social Media Designer",
            tools: "Adobe Photoshop",
            description: "Social media designs for TrustPoint, a training provider in Saudi Arabia, covering cybersecurity, cloud and the skills the job market asks for."
        },
        {
            id: "camera9",
            title: "Camera9 Stationery — Social Media",
            coverImage: "images/social_media/camera9/cover.webp",
            images: getProjectImages("images/social_media/camera9", [
                "1.webp", "2.webp", "3.webp", "4.webp", "5.webp",
                "6.webp", "7.webp", "8.webp", "9.webp", "10.webp", "11.webp"
            ]),
            role: "Social Media Designer",
            tools: "Adobe Photoshop, Illustrator",
            description: "Social media designs for Camera9 Stationery, built around clear product imagery and a consistent brand style."
        },
        {
            id: "dr_tamer",
            title: "Dr. Tamer Onsy Dental Clinic — Social Media",
            coverImage: "images/social_media/dr_tamer/Cover.webp",
            images: getProjectImages("images/social_media/dr_tamer", [
                "1.webp", "2.webp", "3.webp", "4.webp", "5.webp",
                "6.webp", "7.webp", "8.webp", "9.webp", "10.webp"
            ]),
            role: "Social Media Designer",
            tools: "Adobe Creative Suite",
            description: "Social media designs for Dr. Tamer Onsy Dental Clinic that explain dental services clearly and build patient trust."
        },
        {
            id: "swimming",
            title: "Swimming Academies — Social Media",
            coverImage: "images/social_media/swimming/cover.webp",
            images: getProjectImages("images/social_media/swimming", [
                "1.webp", "2.webp", "3.webp", "4.webp", "5.webp",
                "6.webp", "7.webp"
            ]),
            role: "Social Media Designer",
            tools: "Adobe Photoshop",
            description: "Sports social media designs for a swimming academy, with energetic compositions and a clean aquatic palette."
        }
    ]
};

// "All" tab: the order is shuffled on every page load.
// The strongest work is shuffled into the first cards, the older work after it.
const featuredTop = [
    "mahfouz_video1", "grasse", "shaheen", "gopay",
    "jonier_silver", "trustpoint_national_day", "space",
    "mahfouz_social", "logo_dr_tamer", "khairat_branding",
    "mahfouz_video2", "trustpoint_social", "positive_development"
];
const featuredRest = [
    "mal_branding", "logo_mahfouz", "mahfouz_branding",
    "future_media", "upflow_social", "logo_upflow", "camera9",
    "khairat", "dr_tamer", "swimming",
    "animal1", "animal2"
];

function shuffled(list) {
    const a = list.slice();
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

const featuredOrder = [...shuffled(featuredTop), ...shuffled(featuredRest)];

const INITIAL_COUNT = 6;

function getAllProjects() {
    const all = [];
    Object.keys(portfolioData).forEach(category => {
        portfolioData[category].forEach(project => all.push({ ...project, category }));
    });
    return all.sort((a, b) => {
        const ia = featuredOrder.indexOf(a.id);
        const ib = featuredOrder.indexOf(b.id);
        return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib);
    });
}

function categoryLabel(category) {
    return category === 'AI Ads' ? '<span class="accent">AI</span> Ads' : category;
}

// ============================================
// PORTFOLIO GRID
// ============================================
const portfolioGrid = document.getElementById('portfolioGrid');
const portfolioTabs = document.getElementById('portfolioTabs');
const seeMoreContainer = document.getElementById('seeMoreContainer');
const seeMoreBtn = document.getElementById('seeMoreBtn');
let currentCategory = 'all';

function renderPortfolio(category = 'all', showAll = false) {
    portfolioGrid.innerHTML = '';

    const projects = category === 'all'
        ? getAllProjects()
        : portfolioData[category].map(project => ({ ...project, category }));

    const count = showAll ? projects.length : Math.min(INITIAL_COUNT, projects.length);

    projects.slice(0, count).forEach((project, index) => {
        const item = document.createElement('div');
        item.className = 'portfolio-item fade-in';
        item.style.transitionDelay = `${index * 0.06}s`;
        item.setAttribute('role', 'button');
        item.setAttribute('tabindex', '0');
        item.setAttribute('aria-label', `Open ${project.title}`);

        const isVideo = project.videos && project.videos.length > 0;

        if (isVideo) {
            item.innerHTML = `
                <video class="portfolio-video" muted loop playsinline preload="metadata"${project.poster ? ` poster="${project.poster}"` : ''}${project.posterPosition ? ` style="object-position:${project.posterPosition}"` : ''}>
                    <source src="${project.videos[0]}${project.poster ? '' : '#t=0.5'}" type="video/mp4">
                </video>
                ${project.badge ? `<span class="ai-badge">${project.badge}</span>` : ''}
                <div class="play-button" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                </div>
                <div class="portfolio-overlay">
                    <h3 class="portfolio-title">${project.title}</h3>
                    <p class="portfolio-category">${categoryLabel(project.category)}</p>
                </div>
            `;
            const video = item.querySelector('video');
            item.addEventListener('mouseenter', () => {
                video.play().then(() => item.classList.add('is-playing')).catch(() => {});
            });
            item.addEventListener('mouseleave', () => {
                video.pause();
                item.classList.remove('is-playing');
            });
        } else {
            const thumb = project.coverImage || project.images[0] || '';
            item.innerHTML = `
                <img src="${thumb}" alt="${project.title}" class="portfolio-image" loading="lazy">
                <div class="portfolio-overlay">
                    <h3 class="portfolio-title">${project.title}</h3>
                    <p class="portfolio-category">${categoryLabel(project.category)}</p>
                </div>
            `;
        }

        item.addEventListener('click', () => openModal(project));
        item.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openModal(project);
            }
        });
        portfolioGrid.appendChild(item);
    });

    if (!showAll && projects.length > count) {
        seeMoreContainer.style.display = 'flex';
        seeMoreBtn.textContent = `See more (${projects.length - count})`;
    } else {
        seeMoreContainer.style.display = 'none';
    }

    requestAnimationFrame(() => {
        setTimeout(() => {
            portfolioGrid.querySelectorAll('.portfolio-item').forEach(el => el.classList.add('visible'));
        }, 50);
    });
}

portfolioTabs.addEventListener('click', (e) => {
    const btn = e.target.closest('.tab-btn');
    if (!btn) return;
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentCategory = btn.getAttribute('data-category');
    renderPortfolio(currentCategory, false);
});

seeMoreBtn.addEventListener('click', () => renderPortfolio(currentCategory, true));

renderPortfolio(currentCategory, false);

// ============================================
// PROJECT MODAL
// ============================================
const projectModal = document.getElementById('projectModal');
const modalOverlay = document.getElementById('modalOverlay');
const modalClose = document.getElementById('modalClose');

function openModal(project) {
    document.getElementById('modalCategory').innerHTML = categoryLabel(project.category);
    document.getElementById('modalTitle').textContent = project.title;
    document.getElementById('modalRole').textContent = project.role;
    document.getElementById('modalTools').textContent = project.tools;
    document.getElementById('modalDescription').textContent = project.description;

    const gallery = document.getElementById('modalGallery');
    gallery.innerHTML = '';

    if (project.videos && project.videos.length > 0) {
        project.videos.forEach(src => {
            const wrapper = document.createElement('div');
            wrapper.className = 'modal-video-wrapper';
            const video = document.createElement('video');
            video.src = src;
            video.controls = true;
            video.playsInline = true;
            video.className = 'modal-video';
            wrapper.appendChild(video);
            gallery.appendChild(wrapper);
        });
    }

    const images = (project.images || []).filter(img => !isCoverImage(img.split('/').pop()));
    images.forEach((src, index) => {
        const img = document.createElement('img');
        img.src = src;
        img.alt = `${project.title}, image ${index + 1}`;
        img.loading = 'lazy';
        img.className = 'modal-gallery-image';
        img.addEventListener('click', () => openImageLightbox(images, index));
        gallery.appendChild(img);
    });

    projectModal.classList.add('active');
    document.body.style.overflow = 'hidden';

    const firstVideo = gallery.querySelector('.modal-video');
    if (firstVideo) firstVideo.play().catch(() => {});
}

function closeModal() {
    projectModal.querySelectorAll('.modal-video').forEach(v => v.pause());
    projectModal.classList.remove('active');
    document.body.style.overflow = '';
}

modalOverlay.addEventListener('click', closeModal);
modalClose.addEventListener('click', closeModal);

// ============================================
// IMAGE LIGHTBOX
// ============================================
const imageLightbox = document.getElementById('imageLightbox');
const lightboxOverlay = document.getElementById('lightboxOverlay');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');
let currentImageIndex = 0;
let currentImageArray = [];

function openImageLightbox(images, index) {
    currentImageArray = images;
    currentImageIndex = index;
    updateLightboxImage();
    imageLightbox.classList.add('active');
}

function updateLightboxImage() {
    if (!currentImageArray.length) return;
    lightboxImage.src = currentImageArray[currentImageIndex];
    lightboxImage.alt = `Image ${currentImageIndex + 1} of ${currentImageArray.length}`;
    const multiple = currentImageArray.length > 1;
    lightboxPrev.style.display = multiple ? 'flex' : 'none';
    lightboxNext.style.display = multiple ? 'flex' : 'none';
}

function closeImageLightbox() {
    imageLightbox.classList.remove('active');
    currentImageArray = [];
    currentImageIndex = 0;
}

function showNextImage() {
    if (!currentImageArray.length) return;
    currentImageIndex = (currentImageIndex + 1) % currentImageArray.length;
    updateLightboxImage();
}

function showPrevImage() {
    if (!currentImageArray.length) return;
    currentImageIndex = (currentImageIndex - 1 + currentImageArray.length) % currentImageArray.length;
    updateLightboxImage();
}

lightboxOverlay.addEventListener('click', closeImageLightbox);
lightboxClose.addEventListener('click', closeImageLightbox);
lightboxNext.addEventListener('click', showNextImage);
lightboxPrev.addEventListener('click', showPrevImage);

document.addEventListener('keydown', (e) => {
    if (imageLightbox.classList.contains('active')) {
        if (e.key === 'Escape') closeImageLightbox();
        else if (e.key === 'ArrowRight') showNextImage();
        else if (e.key === 'ArrowLeft') showPrevImage();
        return;
    }
    if (e.key === 'Escape' && projectModal.classList.contains('active')) {
        closeModal();
    }
});

// ============================================
// TESTIMONIALS
// ============================================
const testimonialCards = document.querySelectorAll('.testimonial-card');
const indicators = document.querySelectorAll('.indicator');
let currentTestimonial = 0;

function showTestimonial(index) {
    testimonialCards.forEach((card, i) => card.classList.toggle('active', i === index));
    indicators.forEach((dot, i) => dot.classList.toggle('active', i === index));
}

indicators.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        currentTestimonial = index;
        showTestimonial(index);
    });
});

if (testimonialCards.length > 1) {
    setInterval(() => {
        currentTestimonial = (currentTestimonial + 1) % testimonialCards.length;
        showTestimonial(currentTestimonial);
    }, 7000);
}

// ============================================
// SCROLL TO TOP + ACTIVE NAV LINK
// ============================================
const scrollToTopBtn = document.getElementById('scrollToTop');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    const y = window.pageYOffset;
    scrollToTopBtn.classList.toggle('visible', y > 400);

    sections.forEach(section => {
        const top = section.offsetTop - 120;
        const id = section.getAttribute('id');
        if (y > top && y <= top + section.offsetHeight) {
            navLinks.forEach(link => {
                link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
            });
        }
    });
});

scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ============================================
// HERO WORK REEL (3D ring)
// ============================================
(function initReel() {
    const reel = document.getElementById('reel');
    const ring = document.getElementById('reelRing');
    if (!reel || !ring) return;

    // Order of the cards around the ring. Thumbnails live in images/reel/<id>.webp
    const reelOrder = [
        "mahfouz_video1", "shaheen", "grasse", "space", "gopay",
        "logo_dr_tamer", "jonier_silver", "mahfouz_social", "trustpoint_national_day",
        "khairat_branding", "mahfouz_video2", "trustpoint_social", "mal_branding",
        "logo_upflow", "positive_development", "future_media", "mahfouz_branding",
        "logo_mahfouz", "camera9"
    ];

    const byId = {};
    getAllProjects().forEach(p => { byId[p.id] = p; });
    const projects = reelOrder.map(id => byId[id]).filter(Boolean);
    const count = projects.length;
    const step = 360 / count;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const cards = projects.map((project, i) => {
        const card = document.createElement('button');
        card.type = 'button';
        card.className = 'reel-card';
        card.setAttribute('aria-label', `Open ${project.title}`);
        const shortTitle = project.title.split(' — ')[0];
        card.innerHTML = `
            <img src="images/reel/${project.id}.webp" alt="" width="600" height="450" draggable="false">
            <span class="reel-label">${shortTitle}<small>${categoryLabel(project.category)}</small></span>
        `;
        card.addEventListener('focus', () => { targetAngle = -i * step; });
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openModal(project);
            }
        });
        card.dataset.index = i;
        ring.appendChild(card);
        return card;
    });

    let radius = 0;
    let angle = 0;
    let targetAngle = null;
    let velocity = 0;
    let hovering = false;
    let dragging = false;
    let inView = true;
    const autoSpeed = reduce ? 0 : -5; // degrees per second

    function layout() {
        const styles = getComputedStyle(reel);
        const w = parseFloat(styles.getPropertyValue('--w')) || 300;
        const gap = w * 0.1;
        radius = (count * (w + gap)) / (2 * Math.PI);
        reel.style.perspective = `${Math.round(radius * 2.3)}px`;
        cards.forEach((card, i) => {
            card.style.transform = `rotateY(${i * step}deg) translateZ(${radius}px)`;
        });
        render();
    }

    function render() {
        ring.style.transform = `translateZ(${-radius}px) rotateY(${angle}deg)`;
        cards.forEach((card, i) => {
            let a = ((i * step + angle) % 360 + 360) % 360;
            if (a > 180) a -= 360;
            const facing = Math.cos(a * Math.PI / 180);
            card.style.opacity = facing <= 0 ? 0 : Math.min(1, 0.25 + facing);
            card.classList.toggle('is-back', facing <= 0.15);
            card.tabIndex = facing > 0.15 ? 0 : -1;
        });
    }

    let last = performance.now();
    function tick(now) {
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        if (inView) {
            if (dragging) {
                // angle is set by the pointer
            } else if (targetAngle !== null) {
                // ease to the focused card (shortest way round)
                let diff = ((targetAngle - angle) % 360 + 540) % 360 - 180;
                angle += diff * Math.min(1, dt * 6);
                if (Math.abs(diff) < 0.2) targetAngle = null;
            } else if (Math.abs(velocity) > 0.5) {
                angle += velocity * dt;
                velocity *= Math.pow(0.04, dt); // inertia after a drag
            } else if (!hovering) {
                angle += autoSpeed * dt;
            }
            render();
        }
        requestAnimationFrame(tick);
    }

    // Drag to spin; a short tap/click opens the project
    let startX = 0;
    let lastX = 0;
    let lastT = 0;
    let moved = 0;
    let pressedCard = null;

    reel.addEventListener('pointerdown', (e) => {
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        dragging = true;
        targetAngle = null;
        velocity = 0;
        startX = lastX = e.clientX;
        lastT = performance.now();
        moved = 0;
        pressedCard = e.target.closest('.reel-card');
        reel.classList.add('is-dragging');
        reel.setPointerCapture(e.pointerId);
    });

    reel.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        const dx = e.clientX - lastX;
        const now = performance.now();
        const degPerPx = 360 / (2 * Math.PI * radius) * 1.4;
        angle += dx * degPerPx;
        velocity = (dx * degPerPx) / Math.max(0.016, (now - lastT) / 1000);
        lastX = e.clientX;
        lastT = now;
        moved = Math.max(moved, Math.abs(e.clientX - startX));
    });

    function endDrag(e) {
        if (!dragging) return;
        dragging = false;
        reel.classList.remove('is-dragging');
        if (moved < 6) {
            velocity = 0;
            const card = pressedCard || (e && document.elementFromPoint(e.clientX, e.clientY)?.closest('.reel-card'));
            if (card && !card.classList.contains('is-back')) {
                openModal(projects[Number(card.dataset.index)]);
            }
        }
        pressedCard = null;
    }

    reel.addEventListener('pointerup', endDrag);
    reel.addEventListener('pointercancel', () => { dragging = false; reel.classList.remove('is-dragging'); });
    reel.addEventListener('mouseenter', () => { hovering = true; });
    reel.addEventListener('mouseleave', () => { hovering = false; });

    if ('IntersectionObserver' in window) {
        new IntersectionObserver(entries => {
            inView = entries[0].isIntersecting;
            last = performance.now();
        }).observe(reel);
    }

    window.addEventListener('resize', layout);
    layout();
    requestAnimationFrame(tick);
})();

// ============================================
// PROCESS: red line fills as you scroll
// ============================================
(function initProcess() {
    const section = document.getElementById('process');
    const list = document.getElementById('processSteps');
    if (!section || !list) return;
    const steps = [...list.querySelectorAll('.process-step')];

    function update() {
        const rect = list.getBoundingClientRect();
        const vh = window.innerHeight;
        const start = vh * 0.85;
        const end = vh * 0.35;
        const p = Math.min(1, Math.max(0, (start - rect.top) / (start - end + rect.height * 0.5)));
        section.style.setProperty('--p', p.toFixed(3));
        steps.forEach((s, i) => s.classList.toggle('is-active', p >= i / steps.length + 0.02 || p >= 0.999));
    }

    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
})();

// ============================================
// INCOMING CALL (Decline runs away)
// ============================================
(function initCall() {
    const fab = document.getElementById('callFab');
    const modal = document.getElementById('callModal');
    const actions = document.getElementById('callActions');
    const declineWrap = document.getElementById('callDeclineWrap');
    const decline = document.getElementById('callDecline');
    const declineLabel = document.getElementById('callDeclineLabel');
    const answer = document.getElementById('callAnswer');
    const note = document.getElementById('callNote');
    const status = document.getElementById('callStatus');
    if (!fab || !modal) return;

    const notes = [
        "Not so fast.",
        "That button is a little shy.",
        "You can't decline a good idea."
    ];
    const MAX_DODGES = 4;
    let dodges = 0;
    let gaveUp = false;
    let lastFocus = null;
    let ignoreClick = false;

    // Show the floating button after a short delay or once the visitor scrolls
    function showFab() { fab.classList.add('visible'); }
    setTimeout(showFab, 5000);
    window.addEventListener('scroll', () => {
        if (window.scrollY > window.innerHeight * 0.6) showFab();
    }, { passive: true });

    function resetDecline() {
        dodges = 0;
        gaveUp = false;
        declineWrap.classList.remove('gave-up');
        declineWrap.style.transform = '';
        decline.setAttribute('aria-label', 'Decline');
        decline.lastChild.nodeType === 3 && decline.removeChild(decline.lastChild);
        declineLabel.textContent = 'Decline';
        note.textContent = '';
        status.firstChild.textContent = 'Incoming call';
    }

    function openCall() {
        lastFocus = document.activeElement;
        resetDecline();
        modal.hidden = false;
        fab.classList.remove('visible');
        document.body.style.overflow = 'hidden';
        answer.focus();
    }

    function closeCall() {
        modal.hidden = true;
        document.body.style.overflow = '';
        showFab();
        if (lastFocus && lastFocus.focus) lastFocus.focus();
    }

    function giveUp() {
        gaveUp = true;
        declineWrap.style.transform = '';
        declineWrap.classList.add('gave-up');
        decline.setAttribute('aria-label', 'Maybe later');
        decline.appendChild(document.createTextNode('Maybe later'));
        note.textContent = "Fine, I'll wait for your idea.";
    }

    function dodge() {
        if (gaveUp) return;
        dodges += 1;
        if (dodges > MAX_DODGES) { giveUp(); return; }

        const area = actions.getBoundingClientRect();
        const btn = declineWrap.getBoundingClientRect();
        const ans = answer.getBoundingClientRect();
        const home = { x: btn.left - (parseFloat(declineWrap.dataset.dx) || 0), y: btn.top - (parseFloat(declineWrap.dataset.dy) || 0) };

        // pick a new spot inside the actions area, away from the Answer button and from where it is now
        let best = null;
        for (let i = 0; i < 12; i++) {
            const x = area.left + Math.random() * (area.width - btn.width);
            const y = area.top - 40 + Math.random() * (area.height + 10 - btn.height);
            const farFromAnswer = Math.abs(x - ans.left) > btn.width * 1.1 || Math.abs(y - ans.top) > btn.height * 1.1;
            const farFromNow = Math.hypot(x - btn.left, y - btn.top) > btn.width;
            if (farFromAnswer && farFromNow) { best = { x, y }; break; }
        }
        if (!best) best = { x: area.left, y: area.top - 30 };

        const dx = best.x - home.x;
        const dy = best.y - home.y;
        declineWrap.dataset.dx = dx;
        declineWrap.dataset.dy = dy;
        declineWrap.style.transform = `translate(${dx}px, ${dy}px)`;

        note.textContent = notes[Math.min(dodges, notes.length) - 1];
        if (dodges === 3) status.firstChild.textContent = 'Still calling';
    }

    fab.addEventListener('click', openCall);
    modal.querySelectorAll('[data-call-close]').forEach(el => el.addEventListener('click', closeCall));

    // Mouse: it moves away before the pointer can land on it
    declineWrap.addEventListener('pointerenter', (e) => {
        if (e.pointerType === 'mouse') dodge();
    });
    // Touch: it jumps away on the first touch
    decline.addEventListener('pointerdown', (e) => {
        ignoreClick = false;
        if (e.pointerType !== 'mouse' && !gaveUp) {
            e.preventDefault();
            ignoreClick = true; // the browser still sends a click for this tap
            dodge();
        }
    });
    decline.addEventListener('click', (e) => {
        // keyboard users (detail === 0) can always decline; the joke is for pointers only
        if (ignoreClick) { ignoreClick = false; return; }
        if (gaveUp || e.detail === 0) closeCall();
        else dodge();
    });

    answer.addEventListener('click', () => setTimeout(closeCall, 200));

    document.addEventListener('keydown', (e) => {
        if (!modal.hidden && e.key === 'Escape') closeCall();
    });
})();
