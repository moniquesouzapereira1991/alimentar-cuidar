/**
 * Alimentar é Cuidar - JavaScript Interativo
 * Funcionalidades: Menu Mobile, Navegação Suave, Scroll Animations, Back to Top
 */

// ========================================
// Menu Mobile Toggle
// ========================================
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

// Toggle menu mobile
navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
});

// Fechar menu ao clicar em um link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    });
});

// Fechar menu ao clicar fora
document.addEventListener('click', (e) => {
    if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    }
});

// ========================================
// Navegação Suave (Smooth Scroll)
// ========================================
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const headerHeight = document.querySelector('.header').offsetHeight;
            const targetPosition = targetSection.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Smooth scroll para os botões hero
document.querySelectorAll('.hero-buttons a').forEach(button => {
    button.addEventListener('click', (e) => {
        const href = button.getAttribute('href');
        if (href.startsWith('#')) {
            e.preventDefault();
            const targetSection = document.querySelector(href);
            
            if (targetSection) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// ========================================
// Active Link Indicator (Highlight na navegação)
// ========================================
const sections = document.querySelectorAll('.section, .hero');
const observerOptions = {
    threshold: 0.3,
    rootMargin: '-100px 0px -100px 0px'
};

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const sectionId = entry.target.getAttribute('id');
            
            // Remove active de todos os links
            navLinks.forEach(link => link.classList.remove('active-link'));
            
            // Adiciona active ao link correspondente
            const activeLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
            if (activeLink) {
                activeLink.classList.add('active-link');
            }
        }
    });
}, observerOptions);

sections.forEach(section => {
    sectionObserver.observe(section);
});

// ========================================
// Back to Top Button
// ========================================
const backToTopButton = document.getElementById('backToTop');

// Mostrar/Ocultar botão baseado no scroll
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        backToTopButton.classList.add('visible');
    } else {
        backToTopButton.classList.remove('visible');
    }
    
    // Adicionar sombra ao header ao scrollar
    const header = document.querySelector('.header');
    if (window.pageYOffset > 50) {
        header.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.15)';
    } else {
        header.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.12)';
    }
});

// Scroll to top ao clicar
backToTopButton.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ========================================
// Scroll Animations (Fade In ao entrar na viewport)
// ========================================
const animateElements = document.querySelectorAll('.content-box, .recipe-card, .highlight-card, .principle-card, .benefit-card, .tip-card, .curiosity-item');

const animateObserverOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
};

const animateObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('scroll-animate', 'visible');
        }
    });
}, animateObserverOptions);

animateElements.forEach(element => {
    element.classList.add('scroll-animate');
    animateObserver.observe(element);
});

// ========================================
// Recipe Cards Hover Effect Enhancement
// ========================================
const recipeCards = document.querySelectorAll('.recipe-card');

recipeCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// ========================================
// Table Responsiveness Enhancement
// ========================================
function makeTablesResponsive() {
    const tables = document.querySelectorAll('table');
    
    tables.forEach(table => {
        if (!table.closest('.table-responsive')) {
            const wrapper = document.createElement('div');
            wrapper.className = 'table-responsive';
            table.parentNode.insertBefore(wrapper, table);
            wrapper.appendChild(table);
        }
    });
}

// Executar ao carregar
makeTablesResponsive();

// ========================================
// Print Friendly
// ========================================
window.addEventListener('beforeprint', () => {
    // Expandir todos os elementos colapsáveis antes de imprimir
    document.querySelectorAll('.recipe-card').forEach(card => {
        card.style.pageBreakInside = 'avoid';
    });
});

// ========================================
// Accessibility Improvements
// ========================================
// Adicionar indicador de foco visível para navegação por teclado
document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-navigation');
    }
});

document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-navigation');
});

// Adicionar estilos para navegação por teclado
const style = document.createElement('style');
style.textContent = `
    .keyboard-navigation *:focus {
        outline: 3px solid var(--primary-color) !important;
        outline-offset: 2px;
    }
    
    .active-link {
        color: var(--primary-color) !important;
        background-color: var(--bg-cream) !important;
        font-weight: 600;
    }
`;
document.head.appendChild(style);

// ========================================
// Performance: Lazy Loading de Imagens (se houver)
// ========================================
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                observer.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ========================================
// Easter Egg: Confetti no Hero ao clicar no coração
// ========================================
const navBrandIcon = document.querySelector('.nav-brand i');
let clickCount = 0;

navBrandIcon.addEventListener('click', () => {
    clickCount++;
    
    if (clickCount === 3) {
        // Criar efeito de "amor" visual
        const originalColor = navBrandIcon.style.color;
        
        let colors = ['#FF6B35', '#FF8A5B', '#FFD166', '#EF476F', '#06A77D'];
        let colorIndex = 0;
        
        const colorInterval = setInterval(() => {
            navBrandIcon.style.color = colors[colorIndex];
            colorIndex = (colorIndex + 1) % colors.length;
        }, 200);
        
        setTimeout(() => {
            clearInterval(colorInterval);
            navBrandIcon.style.color = originalColor;
            clickCount = 0;
        }, 2000);
    }
});

// ========================================
// Console Message
// ========================================
console.log('%c🍽️ Alimentar é Cuidar', 'font-size: 24px; color: #FF6B35; font-weight: bold;');
console.log('%c❤️ Transformando carinho em saúde através da alimentação', 'font-size: 14px; color: #4A9B5C;');
console.log('%cDesenvolvido com amor para as famílias brasileiras 🇧🇷', 'font-size: 12px; color: #666;');

// ========================================
// Loading Animation (Fade in da página)
// ========================================
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// ========================================
// Copy Recipe to Clipboard (Feature adicional)
// ========================================
function addCopyButtons() {
    recipeCards.forEach(card => {
        const header = card.querySelector('.recipe-header');
        const copyBtn = document.createElement('button');
        copyBtn.innerHTML = '<i class="fas fa-copy"></i>';
        copyBtn.className = 'copy-recipe-btn';
        copyBtn.title = 'Copiar receita';
        copyBtn.style.cssText = `
            background: rgba(255,255,255,0.2);
            border: none;
            color: white;
            padding: 8px 12px;
            border-radius: 6px;
            cursor: pointer;
            transition: all 0.3s ease;
            font-size: 1rem;
        `;
        
        copyBtn.addEventListener('mouseenter', function() {
            this.style.background = 'rgba(255,255,255,0.3)';
        });
        
        copyBtn.addEventListener('mouseleave', function() {
            this.style.background = 'rgba(255,255,255,0.2)';
        });
        
        copyBtn.addEventListener('click', async (e) => {
            e.stopPropagation();
            
            // Extrair texto da receita
            const title = card.querySelector('h4').textContent;
            const ingredients = Array.from(card.querySelectorAll('.ingredients li'))
                .map(li => `• ${li.textContent}`)
                .join('\n');
            const preparation = Array.from(card.querySelectorAll('.preparation li'))
                .map((li, index) => `${index + 1}. ${li.textContent}`)
                .join('\n');
            
            const recipeText = `
${title}

INGREDIENTES:
${ingredients}

MODO DE PREPARO:
${preparation}

---
Receita do projeto "Alimentar é Cuidar"
            `.trim();
            
            try {
                await navigator.clipboard.writeText(recipeText);
                
                // Feedback visual
                copyBtn.innerHTML = '<i class="fas fa-check"></i>';
                copyBtn.style.background = 'rgba(255,255,255,0.4)';
                
                setTimeout(() => {
                    copyBtn.innerHTML = '<i class="fas fa-copy"></i>';
                    copyBtn.style.background = 'rgba(255,255,255,0.2)';
                }, 2000);
            } catch (err) {
                console.error('Erro ao copiar:', err);
                copyBtn.innerHTML = '<i class="fas fa-times"></i>';
                setTimeout(() => {
                    copyBtn.innerHTML = '<i class="fas fa-copy"></i>';
                }, 2000);
            }
        });
        
        header.appendChild(copyBtn);
    });
}

// Adicionar botões de copiar após o carregamento
window.addEventListener('load', addCopyButtons);

// ========================================
// Search/Filter Recipes (Feature adicional)
// ========================================
function addRecipeSearch() {
    const recipesSection = document.querySelector('#receitas');
    if (!recipesSection) return;
    
    // Criar barra de busca
    const searchContainer = document.createElement('div');
    searchContainer.style.cssText = `
        margin-bottom: 2rem;
        text-align: center;
    `;
    
    const searchInput = document.createElement('input');
    searchInput.type = 'text';
    searchInput.placeholder = '🔍 Buscar receitas...';
    searchInput.style.cssText = `
        width: 100%;
        max-width: 500px;
        padding: 1rem 1.5rem;
        border: 2px solid var(--primary-color);
        border-radius: 50px;
        font-size: 1rem;
        font-family: 'Poppins', sans-serif;
        transition: all 0.3s ease;
    `;
    
    searchInput.addEventListener('focus', function() {
        this.style.boxShadow = '0 4px 16px rgba(255, 107, 53, 0.3)';
    });
    
    searchInput.addEventListener('blur', function() {
        this.style.boxShadow = 'none';
    });
    
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        
        recipeCards.forEach(card => {
            const title = card.querySelector('h4').textContent.toLowerCase();
            const ingredients = Array.from(card.querySelectorAll('.ingredients li'))
                .map(li => li.textContent.toLowerCase())
                .join(' ');
            
            const matches = title.includes(searchTerm) || ingredients.includes(searchTerm);
            
            if (matches || searchTerm === '') {
                card.style.display = 'block';
                card.style.animation = 'fadeIn 0.5s ease';
            } else {
                card.style.display = 'none';
            }
        });
    });
    
    searchContainer.appendChild(searchInput);
    
    const sectionHeader = recipesSection.querySelector('.section-header');
    sectionHeader.after(searchContainer);
}

// Adicionar busca após o carregamento
window.addEventListener('load', addRecipeSearch);

// ========================================
// Tooltip para badges e ícones
// ========================================
function addTooltips() {
    const badges = document.querySelectorAll('.badge-inclusive');
    
    badges.forEach(badge => {
        badge.style.cursor = 'help';
        badge.title = 'Esta receita é adequada para pessoas com restrições alimentares';
    });
}

window.addEventListener('load', addTooltips);

// ========================================
// Analytics & Tracking (Placeholder)
// ========================================
function trackInteraction(category, action, label) {
    // Placeholder para integração futura com Google Analytics ou similar
    console.log(`[Analytics] ${category} - ${action} - ${label}`);
}

// Track clicks em receitas
recipeCards.forEach(card => {
    card.addEventListener('click', () => {
        const recipeName = card.querySelector('h4').textContent;
        trackInteraction('Recipes', 'Click', recipeName);
    });
});

// Track navigation clicks
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        const sectionName = link.textContent;
        trackInteraction('Navigation', 'Click', sectionName);
    });
});

// ========================================
// Finalização
// ========================================
console.log('%c✅ JavaScript carregado com sucesso!', 'color: #06A77D; font-weight: bold;');

// Export functions for potential testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        makeTablesResponsive,
        addCopyButtons,
        addRecipeSearch,
        trackInteraction
    };
}