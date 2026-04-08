document.addEventListener('DOMContentLoaded', () => {
    // ========================================
    // PRELOADER
    // ========================================
    const preloader = document.getElementById('preloader');
    if (preloader) {
        setTimeout(() => {
            preloader.classList.add('hide');
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 500);
        }, 800);
    }

    // ========================================
    // MOBILE MENU
    // ========================================
    const menuToggle = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');
    let isMenuOpen = false;

    function closeMenu() {
        if (navLinks) {
            navLinks.style.display = '';
            isMenuOpen = false;
        }
    }

    function openMenu() {
        if (navLinks) {
            navLinks.style.display = 'flex';
            isMenuOpen = true;
        }
    }

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            if (isMenuOpen) {
                closeMenu();
            } else {
                openMenu();
            }
        });

        const navLinksItems = navLinks.querySelectorAll('a');
        navLinksItems.forEach(link => {
            link.addEventListener('click', () => {
                closeMenu();
            });
        });

        document.addEventListener('click', (e) => {
            if (isMenuOpen && !navLinks.contains(e.target) && !menuToggle.contains(e.target)) {
                closeMenu();
            }
        });
    }

    // ========================================
    // GALLERY DATA
    // ========================================
    const galleryItems = [
        { id: 1, title: "Летняя свадьба", category: "wedding", image: "images/gallery/summerwedding.png" },
        { id: 2, title: "Портрет в студии", category: "portrait", image: "images/gallery/portrait.png" },
        { id: 3, title: "Fashion съёмка", category: "fashion", image: "images/gallery/Fashion.png" },
        { id: 4, title: "Интерьер ресторана", category: "interior", image: "images/gallery/Restaurantinterior.png" },
        { id: 5, title: "Городская свадьба", category: "wedding", image: "images/gallery/Citywedding.png" },
        { id: 6, title: "Домашний интерьер", category: "interior", image: "images/gallery/Homeinterior.png" },
        { id: 7, title: "Свадебный танец", category: "wedding", image: "images/gallery/weddingdance.png" },
        { id: 8, title: "Уличный портрет", category: "portrait", image: "images/gallery/Streetportrait.png" },
        { id: 9, title: "Офисный интерьер", category: "interior", image: "images/gallery/Officeinterior.png" }
    ];

    const galleryGrid = document.getElementById('gallery-grid');
    let currentLightboxIndex = 0;
    let currentLightboxItems = [];

    function renderGallery(items) {
        if (!galleryGrid) return;

        if (items.length === 0) {
            galleryGrid.innerHTML = '<div class="gallery-loader"><p>Нет работ в этой категории</p></div>';
            return;
        }

        galleryGrid.innerHTML = items.map((item, idx) => `
            <div class="gallery-item" data-id="${item.id}" data-index="${idx}">
                <img src="${item.image}" alt="${item.title}" loading="lazy">
            </div>
        `).join('');

        // Add click event for lightbox
        document.querySelectorAll('.gallery-item').forEach((item, idx) => {
            item.addEventListener('click', () => {
                const index = parseInt(item.getAttribute('data-index'));
                openLightbox(index, items);
            });
        });
    }

    function getCategoryName(category) {
        const names = {
            wedding: 'Свадьба',
            portrait: 'Портрет',
            fashion: 'Fashion',
            interior: 'Интерьер'
        };
        return names[category] || category;
    }

    // Initial render
    renderGallery(galleryItems);

    // Filter buttons
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.getAttribute('data-filter');
            
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            if (filter === 'all') {
                renderGallery(galleryItems);
            } else {
                const filtered = galleryItems.filter(item => item.category === filter);
                renderGallery(filtered);
            }
        });
    });

    // ========================================
    // LIGHTBOX с навигацией
    // ========================================
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxClose = document.querySelector('.lightbox-close');
    const lightboxPrev = document.querySelector('.lightbox-prev');
    const lightboxNext = document.querySelector('.lightbox-next');

    function openLightbox(index, items) {
        currentLightboxIndex = index;
        currentLightboxItems = items;
        updateLightbox();
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function updateLightbox() {
        const item = currentLightboxItems[currentLightboxIndex];
        if (item) {
            lightboxImg.src = item.image;
            lightboxCaption.textContent = `${item.title} — ${getCategoryName(item.category)}`;
        }
    }

    function nextImage() {
        if (currentLightboxIndex < currentLightboxItems.length - 1) {
            currentLightboxIndex++;
            updateLightbox();
        }
    }

    function prevImage() {
        if (currentLightboxIndex > 0) {
            currentLightboxIndex--;
            updateLightbox();
        }
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }

    if (lightboxClose) {
        lightboxClose.addEventListener('click', closeLightbox);
    }

    if (lightboxPrev) {
        lightboxPrev.addEventListener('click', (e) => {
            e.stopPropagation();
            prevImage();
        });
    }

    if (lightboxNext) {
        lightboxNext.addEventListener('click', (e) => {
            e.stopPropagation();
            nextImage();
        });
    }

    if (lightbox) {
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });
    }

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (lightbox && lightbox.classList.contains('active')) {
            if (e.key === 'ArrowLeft') {
                prevImage();
            } else if (e.key === 'ArrowRight') {
                nextImage();
            } else if (e.key === 'Escape') {
                closeLightbox();
            }
        }
    });

    // ========================================
    // SMOOTH SCROLL
    // ========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // ========================================
    // SCROLL TO TOP BUTTON
    // ========================================
    const scrollToTopBtn = document.getElementById('scroll-to-top');
    
    if (scrollToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 400) {
                scrollToTopBtn.classList.add('visible');
            } else {
                scrollToTopBtn.classList.remove('visible');
            }
        });
        
        scrollToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ========================================
    // ACTIVE NAV LINK ON SCROLL
    // ========================================
    const sections = document.querySelectorAll('section[id]');
    const navLinksItems = document.querySelectorAll('.nav-links a');
    
    window.addEventListener('scroll', () => {
        let current = '';
        const scrollPos = window.scrollY + 150;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinksItems.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href').substring(1);
            if (href === current) {
                link.classList.add('active');
            }
        });
    });

    // ========================================
    // CONTACT FORM (local only)
    // ========================================
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value;
            
            console.log('Form submitted:', { name, email, subject, message });
            alert('Спасибо! Ваша заявка отправлена. Я свяжусь с вами в ближайшее время.');
            contactForm.reset();
        });
    }
});