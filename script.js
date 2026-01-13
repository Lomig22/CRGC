/* ============================================
   CRGC - JavaScript Interactions
   ============================================ */

(function() {
    'use strict';

    // === NAVIGATION ===
    const navbar = document.getElementById('navbar');
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    // Scroll effect sur la navbar
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    });

    // Menu mobile
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            mobileMenuBtn.classList.toggle('active');
        });
    }

    // Smooth scroll pour les liens d'ancrage
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            
            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                // Fermer le menu mobile si ouvert
                if (navLinks.classList.contains('active')) {
                    navLinks.classList.remove('active');
                    mobileMenuBtn.classList.remove('active');
                }
            }
        });
    });

    // === SCROLL REVEAL ANIMATIONS ===
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const observerCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    // Observer les sections pour animations
    const revealElements = document.querySelectorAll('.solution-card, .process-step, .value-card, .benefit-item');
    revealElements.forEach(el => {
        el.classList.add('scroll-reveal');
        observer.observe(el);
    });

    // === FORMULAIRE DE CONTACT ===
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const submitButton = contactForm.querySelector('button[type="submit"]');
            const originalText = submitButton.textContent;
            
            // Désactiver le bouton pendant l'envoi
            submitButton.disabled = true;
            submitButton.textContent = 'Envoi en cours...';
            
            // Récupérer les données du formulaire
            const formData = new FormData(contactForm);
            const data = Object.fromEntries(formData);
            
            try {
                // Simuler l'envoi (à remplacer par votre logique d'envoi réelle)
                await simulateFormSubmission(data);
                
                // Afficher le message de succès
                showNotification('Merci pour votre message ! Nous vous contacterons rapidement.', 'success');
                
                // Réinitialiser le formulaire
                contactForm.reset();
                
            } catch (error) {
                // Afficher le message d'erreur
                showNotification('Une erreur est survenue. Veuillez réessayer ou nous contacter par téléphone.', 'error');
            } finally {
                // Réactiver le bouton
                submitButton.disabled = false;
                submitButton.textContent = originalText;
            }
        });
    }

    // Fonction de simulation d'envoi de formulaire
    function simulateFormSubmission(data) {
        return new Promise((resolve, reject) => {
            // Simuler un délai réseau
            setTimeout(() => {
                // Ici, vous intégreriez votre logique d'envoi réelle
                // (API backend, service d'emailing, etc.)
                console.log('Données du formulaire:', data);
                resolve();
            }, 1500);
        });
    }

    // === SYSTÈME DE NOTIFICATIONS ===
    function showNotification(message, type = 'info') {
        // Créer l'élément de notification
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        
        // Ajouter les styles en ligne
        Object.assign(notification.style, {
            position: 'fixed',
            top: '100px',
            right: '20px',
            padding: '1rem 1.5rem',
            borderRadius: '0.5rem',
            boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
            zIndex: '9999',
            maxWidth: '400px',
            animation: 'slideInRight 0.3s ease',
            backgroundColor: type === 'success' ? '#10B981' : '#EF4444',
            color: 'white',
            fontWeight: '500'
        });
        
        // Ajouter au DOM
        document.body.appendChild(notification);
        
        // Supprimer après 5 secondes
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, 5000);
    }

    // Ajouter les animations de notification
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOutRight {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(400px);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);

    // === VALIDATION DE FORMULAIRE ===
    const formInputs = document.querySelectorAll('.contact-form input, .contact-form textarea');
    
    formInputs.forEach(input => {
        // Validation en temps réel
        input.addEventListener('blur', () => {
            validateInput(input);
        });
        
        // Retirer l'erreur lors de la saisie
        input.addEventListener('input', () => {
            removeError(input);
        });
    });

    function validateInput(input) {
        const value = input.value.trim();
        let isValid = true;
        let errorMessage = '';

        // Vérifier si le champ est requis et vide
        if (input.hasAttribute('required') && !value) {
            isValid = false;
            errorMessage = 'Ce champ est obligatoire';
        }
        
        // Validation spécifique par type
        if (value && input.type === 'email') {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                isValid = false;
                errorMessage = 'Email invalide';
            }
        }
        
        if (value && input.type === 'tel') {
            const phoneRegex = /^[0-9\s\-\+\(\)]{10,}$/;
            if (!phoneRegex.test(value)) {
                isValid = false;
                errorMessage = 'Numéro de téléphone invalide';
            }
        }

        if (!isValid) {
            showError(input, errorMessage);
        } else {
            removeError(input);
        }

        return isValid;
    }

    function showError(input, message) {
        removeError(input);
        
        input.style.borderColor = '#EF4444';
        
        const errorElement = document.createElement('span');
        errorElement.className = 'input-error';
        errorElement.textContent = message;
        errorElement.style.color = '#EF4444';
        errorElement.style.fontSize = '0.875rem';
        errorElement.style.marginTop = '0.25rem';
        errorElement.style.display = 'block';
        
        input.parentElement.appendChild(errorElement);
    }

    function removeError(input) {
        input.style.borderColor = '';
        const errorElement = input.parentElement.querySelector('.input-error');
        if (errorElement) {
            errorElement.remove();
        }
    }

    // === ANALYTICS (Google Analytics / Matomo) ===
    // Fonction pour tracker les clics sur les CTA
    function trackCTAClick(ctaName) {
        // Remplacer par votre système d'analytics
        console.log('CTA Click:', ctaName);
        
        // Exemple Google Analytics (si installé)
        if (typeof gtag !== 'undefined') {
            gtag('event', 'click', {
                'event_category': 'CTA',
                'event_label': ctaName
            });
        }
    }

    // Tracker les clics sur les boutons CTA
    document.querySelectorAll('.btn-primary, .btn-secondary').forEach(btn => {
        btn.addEventListener('click', function() {
            const ctaText = this.textContent.trim();
            trackCTAClick(ctaText);
        });
    });

    // === PERFORMANCES ===
    // Lazy loading des images (si ajoutées ultérieurement)
    if ('IntersectionObserver' in window) {
        const lazyImages = document.querySelectorAll('img[data-src]');
        
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    observer.unobserve(img);
                }
            });
        });

        lazyImages.forEach(img => imageObserver.observe(img));
    }

    // === ANIMATIONS DES CARTES VISUELLES HERO ===
    const visualCards = document.querySelectorAll('.visual-card');
    
    visualCards.forEach((card, index) => {
        // Ajouter une interaction au hover
        card.addEventListener('mouseenter', () => {
            card.style.transform = `translateY(-10px) scale(1.05)`;
            card.style.transition = 'all 0.3s ease';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });

    // === ANIMATIONS DES BARRES DE GRAPHIQUE ===
    const chartBars = document.querySelectorAll('.bar');
    
    // Observer pour animer les barres quand elles sont visibles
    if (chartBars.length > 0) {
        const barsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const bars = entry.target.querySelectorAll('.bar');
                    bars.forEach((bar, index) => {
                        setTimeout(() => {
                            bar.style.opacity = '1';
                            bar.style.transform = 'scaleY(1)';
                        }, index * 100);
                    });
                    barsObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        const chartContainer = document.querySelector('.chart-bars');
        if (chartContainer) {
            chartBars.forEach(bar => {
                bar.style.opacity = '0';
                bar.style.transform = 'scaleY(0)';
                bar.style.transformOrigin = 'bottom';
                bar.style.transition = 'all 0.5s ease';
            });
            barsObserver.observe(chartContainer);
        }
    }

    // === COMPTEURS ANIMÉS (pour stats futures) ===
    function animateCounter(element, start, end, duration) {
        let startTimestamp = null;
        
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const value = Math.floor(progress * (end - start) + start);
            element.textContent = value;
            
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        
        window.requestAnimationFrame(step);
    }

    // === ACCESSIBILITÉ ===
    // Gestion du focus pour le clavier
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
            document.body.classList.add('keyboard-navigation');
        }
    });

    document.addEventListener('mousedown', () => {
        document.body.classList.remove('keyboard-navigation');
    });

    // Ajouter les styles pour la navigation au clavier
    const a11yStyle = document.createElement('style');
    a11yStyle.textContent = `
        body:not(.keyboard-navigation) *:focus {
            outline: none;
        }
        
        .keyboard-navigation *:focus {
            outline: 2px solid #3B82F6;
            outline-offset: 2px;
        }
    `;
    document.head.appendChild(a11yStyle);

    // === GESTION DES ERREURS ===
    window.addEventListener('error', (e) => {
        console.error('Erreur détectée:', e.error);
        // Ici, vous pourriez envoyer l'erreur à un service de monitoring
    });

    // === INITIALISATION ===
    console.log('🚀 CRGC - Site initialisé avec succès');
    
    // Vérifier les performances
    if (window.performance) {
        window.addEventListener('load', () => {
            const loadTime = performance.now();
            console.log(`⚡ Temps de chargement: ${loadTime.toFixed(2)}ms`);
        });
    }

})();
