// ============================================
// O AGRO DO AMANHÃ - JavaScript
// Interatividades e efeitos visuais
// ============================================

// Configuração de observação de elementos
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-up');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observar elementos para animação ao scroll
function initScrollAnimations() {
    const elements = document.querySelectorAll(
        '.tech-card, .stat-card, .component-card, .beneficio-card, .section-image'
    );
    elements.forEach(el => observer.observe(el));
}

// Efeito parallax no hero
function initParallax() {
    const heroBackground = document.querySelector('.hero-background');
    if (!heroBackground) return;
    
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        const heroSection = document.querySelector('.hero');
        
        if (scrollY < heroSection.offsetHeight) {
            heroBackground.style.transform = `translateY(${scrollY * 0.5}px)`;
        }
    });
}

// Contador de números com animação
function animateNumbers() {
    const statNumbers = document.querySelectorAll('.stat-number');
    const observerNumbers = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                const finalValue = parseInt(element.textContent);
                const duration = 1500; // ms
                const startTime = Date.now();
                
                const animate = () => {
                    const elapsed = Date.now() - startTime;
                    const progress = Math.min(elapsed / duration, 1);
                    const currentValue = Math.floor(finalValue * progress);
                    element.textContent = currentValue + '%';
                    
                    if (progress < 1) {
                        requestAnimationFrame(animate);
                    }
                };
                
                animate();
                observerNumbers.unobserve(element);
            }
        });
    }, { threshold: 0.5 });
    
    statNumbers.forEach(num => observerNumbers.observe(num));
}

// Navegação suave
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href === '#') return;
            
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

// Efeito hover nos cards
function initCardHovers() {
    const cards = document.querySelectorAll(
        '.tech-card, .component-card, .stat-card, .beneficio-card'
    );
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.3s ease';
        });
    });
}

// Efeito de scroll na navbar
function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    let lastScrollY = 0;
    
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        
        if (scrollY > 50) {
            navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.boxShadow = 'none';
        }
        
        lastScrollY = scrollY;
    });
}

// Animação de entrada dos elementos hero
function initHeroAnimation() {
    const heroText = document.querySelector('.hero-text');
    const heroImage = document.querySelector('.hero-image');
    
    if (heroText) {
        heroText.classList.add('fade-in-left');
    }
    
    if (heroImage) {
        heroImage.classList.add('fade-in-right');
    }
}

// Efeito de clique nos botões
function initButtonEffects() {
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Criar efeito ripple
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.position = 'absolute';
            ripple.style.width = size + 'px';
            ripple.style.height = size + 'px';
            ripple.style.borderRadius = '50%';
            ripple.style.backgroundColor = 'rgba(255, 255, 255, 0.5)';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.style.pointerEvents = 'none';
            ripple.style.animation = 'ripple 0.6s ease-out';
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    });
}

// Adicionar animação ripple ao CSS dinamicamente
function addRippleAnimation() {
    if (!document.querySelector('style[data-ripple]')) {
        const style = document.createElement('style');
        style.setAttribute('data-ripple', 'true');
        style.textContent = `
            @keyframes ripple {
                to {
                    transform: scale(4);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Função para contar elementos vistos
function initElementCounter() {
    const sections = document.querySelectorAll('section');
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const cards = entry.target.querySelectorAll(
                    '.tech-card, .component-card, .stat-card'
                );
                cards.forEach((card, index) => {
                    setTimeout(() => {
                        card.classList.add('fade-in-up');
                    }, index * 100);
                });
            }
        });
    }, { threshold: 0.1 });
    
    sections.forEach(section => sectionObserver.observe(section));
}

// Efeito de foco nos inputs (se houver)
function initFormEffects() {
    const inputs = document.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.style.borderColor = 'var(--primary)';
            this.style.boxShadow = '0 0 0 3px rgba(45, 119, 82, 0.1)';
        });
        
        input.addEventListener('blur', function() {
            this.style.borderColor = 'var(--border)';
            this.style.boxShadow = 'none';
        });
    });
}

// Inicializar tudo quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', () => {
    console.log('🌱 O Agro do Amanhã - Inicializando...');
    
    // Executar todas as inicializações
    addRippleAnimation();
    initHeroAnimation();
    initScrollAnimations();
    initParallax();
    initSmoothScroll();
    initCardHovers();
    initNavbarScroll();
    initButtonEffects();
    initElementCounter();
    initFormEffects();
    
    // Animar números com delay
    setTimeout(() => {
        animateNumbers();
    }, 500);
    
    console.log('✅ Site carregado com sucesso!');
});

// Tratamento de redimensionamento da janela
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        // Reinicializar animações se necessário
    }, 250);
});

// Prevenir comportamento padrão de links com href="#"
document.addEventListener('click', (e) => {
    if (e.target.getAttribute('href') === '#') {
        e.preventDefault();
    }
});
