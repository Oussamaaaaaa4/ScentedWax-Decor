// ============================================
// LUMIÈRE DE CIRE - Clean & Smooth Animations
// ============================================

// Scroll Reveal Animation

function initScrollReveal() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    const elements = document.querySelectorAll(
        '.product-card, .option, .contact-item, .about-content, .about-image'
    );

    elements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease';
        observer.observe(el);
    });
}

// Mobile Menu Toggle
function initMobileMenu() {
    const toggle = document.querySelector('.mobile-menu-toggle');
    const nav = document.querySelector('.nav-links');
    
    if (!toggle || !nav) return;
    
    toggle.addEventListener('click', (e) => {
        e.stopPropagation();
        toggle.classList.toggle('active');
        nav.classList.toggle('active');
    });
    
    nav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            toggle.classList.remove('active');
            nav.classList.remove('active');
        });
    });
    
    document.addEventListener('click', (e) => {
        if (!toggle.contains(e.target) && !nav.contains(e.target)) {
            toggle.classList.remove('active');
            nav.classList.remove('active');
        }
    });
}

// Header Scroll Effect
function initHeader() {
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

// Dark Mode Toggle
function initDarkMode() {
    const toggle = document.getElementById('dark-mode-toggle');
    const body = document.body;
    const icon = toggle?.querySelector('i');
    
    if (!toggle) return;

    const isDark = localStorage.getItem('darkMode') === 'true';
    if (isDark) {
        body.classList.add('dark-mode');
        icon?.classList.remove('fa-moon');
        icon?.classList.add('fa-sun');
    }

    toggle.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
        const dark = body.classList.contains('dark-mode');
        
        if (icon) {
            if (dark) {
                icon.classList.remove('fa-moon');
                icon.classList.add('fa-sun');
            } else {
                icon.classList.remove('fa-sun');
                icon.classList.add('fa-moon');
            }
        }
        
        localStorage.setItem('darkMode', dark);
    });
}

// Language Switcher
function initLanguage() {
    const select = document.getElementById('language-select');
    if (!select) return;
    
    select.addEventListener('change', (e) => {
        const lang = e.target.value;
        document.querySelectorAll(`[data-lang-${lang}]`).forEach(el => {
            const text = el.getAttribute(`data-lang-${lang}`);
            if (text) el.textContent = text;
        });
    });
}

// Gallery Modal
function showGallery(category, images) {
    const modal = document.getElementById('image-modal');
    const title = document.getElementById('modal-title');
    const container = modal?.querySelector('.modal-images');
    
    if (!modal || !container) return;

    const titles = {
        'scented-candles': 'Scented Candles Collection',
        'wax-decor': 'Wax Decorations Collection',
        'wax': 'Scented Wax Products'
    };
    
    title.textContent = titles[category] || 'Gallery';
    container.innerHTML = '';

    images.forEach((src, i) => {
        const img = document.createElement('img');
        img.src = src;
        img.alt = `${category} ${i + 1}`;
        img.loading = 'lazy';
        img.addEventListener('click', () => showContactModal(category, src, i));
        container.appendChild(img);
    });

    modal.style.display = 'block';
    modal.offsetHeight;
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

// Contact Modal
function showContactModal(category, src, index) {
    const existing = document.getElementById('image-contact-modal');
    if (existing) existing.remove();

    const modal = document.createElement('div');
    modal.id = 'image-contact-modal';
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close-modal">&times;</span>
            <h2 class="modal-title">Order This Item</h2>
            <div style="text-align: center; margin-bottom: 2rem;">
                <img src="${src}" alt="Product" style="max-width: 100%; height: 300px; object-fit: cover; border-radius: 15px; box-shadow: 0 10px 30px rgba(0,0,0,0.2);">
            </div>
            <div class="modal-contact-info">
                <h3>Contact us to order!</h3>
                <p>Get this beautiful piece delivered to your door</p>
                <div class="contact-buttons">
                    <a href="https://wa.me/212707631072?text=Hi! I'm interested in this ${category} item (Image ${index + 1})." target="_blank" class="contact-btn whatsapp">
                        <i class="fab fa-whatsapp"></i><span>WhatsApp</span>
                    </a>
                    <a href="https://instagram.com/scentedwax_decor1" target="_blank" class="contact-btn instagram">
                        <i class="fab fa-instagram"></i><span>Instagram</span>
                    </a>
                    <div class="contact-btn email" style="cursor: default;">
                        <i class="fas fa-envelope"></i><span>scentedwaxdecor@gmail.com</span>
                    </div>


                </div>
                <p class="delivery-note">Livraison partout au Maroc • Fast & Reliable</p>
            </div>
        </div>
    `;

    document.body.appendChild(modal);
    
    requestAnimationFrame(() => {
        modal.style.display = 'block';
        modal.classList.add('show');
    });

    const close = () => {
        modal.classList.remove('show');
        setTimeout(() => modal.remove(), 300);
    };

    modal.querySelector('.close-modal').addEventListener('click', close);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) close();
    });
}

// Product Cards Click
function initProductCards() {
    document.querySelectorAll('.product-card').forEach(card => {
        card.addEventListener('click', () => {
            const category = card.getAttribute('data-category');
            const mainImg = card.querySelector('img')?.src;
            const extraImgs = Array.from(card.querySelectorAll('.extra-images img')).map(img => img.src);
            showGallery(category, [mainImg, ...extraImgs]);
        });
    });
}

// Modal Close
function initModalClose() {
    const modal = document.getElementById('image-modal');
    if (!modal) return;

    const close = () => {
        modal.classList.remove('show');
        setTimeout(() => {
            modal.style.display = 'none';
            document.body.style.overflow = '';
        }, 300);
    };

    modal.querySelector('.close-modal')?.addEventListener('click', close);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) close();
    });
    
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            close();
            const contactModal = document.getElementById('image-contact-modal');
            if (contactModal) {
                contactModal.classList.remove('show');
                setTimeout(() => contactModal.remove(), 300);
            }
        }
    });
}

// Copy Email Function
function copyEmail() {
    const email = 'scentedwaxdecor@gmail.com';
    navigator.clipboard.writeText(email).then(() => {
        const btn = document.querySelector('.copy-btn');
        const originalIcon = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-check"></i>';
        btn.style.background = '#4CAF50';
        setTimeout(() => {
            btn.innerHTML = originalIcon;
            btn.style.background = '';
        }, 2000);
    }).catch(err => {
        console.error('Failed to copy:', err);
    });
}

// Initialize Everything
document.addEventListener('DOMContentLoaded', () => {
    initScrollReveal();

    initMobileMenu();
    initHeader();
    initDarkMode();
    initLanguage();
    initProductCards();
    initModalClose();
});
