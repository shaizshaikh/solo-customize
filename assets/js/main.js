/* ==========================================================================
   SOLO GHOST THEME - ENHANCED WITH DARK MODE & ACCESSIBILITY
   ========================================================================== */

// Theme management
class ThemeManager {
    constructor() {
        this.theme = localStorage.getItem('theme') || 'light';
        this.init();
    }

    init() {
        // Set initial theme
        this.setTheme(this.theme);
        
        // Create theme toggle button
        this.createThemeToggle();
        
        // Listen for system theme changes
        this.listenForSystemTheme();
    }

    setTheme(theme) {
        this.theme = theme;
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
        
        // Update theme toggle button state
        this.updateThemeToggle();
        
        // Announce theme change to screen readers
        this.announceThemeChange(theme);
    }

    toggleTheme() {
        const newTheme = this.theme === 'light' ? 'dark' : 'light';
        this.setTheme(newTheme);
    }

    createThemeToggle() {
        // Find header actions container
        const headerActions = document.querySelector('.gh-head-actions');
        if (!headerActions) return;

        // Create theme toggle button
        const themeToggle = document.createElement('button');
        themeToggle.className = 'theme-toggle';
        themeToggle.setAttribute('aria-label', 'Toggle dark mode');
        themeToggle.setAttribute('title', 'Toggle dark mode');
        themeToggle.innerHTML = `
            <svg class="sun-icon" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2.25a.75.75 0 01.75.75v2.25a.75.75 0 01-1.5 0V3a.75.75 0 01.75-.75zM7.5 12a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM18.894 6.166a.75.75 0 00-1.06-1.06l-1.591 1.59a.75.75 0 101.06 1.061l1.591-1.59zM21.75 12a.75.75 0 01-.75.75h-2.25a.75.75 0 010-1.5H21a.75.75 0 01.75.75zM17.834 18.894a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 10-1.061 1.06l1.59 1.591zM12 18a.75.75 0 01.75.75V21a.75.75 0 01-1.5 0v-2.25A.75.75 0 0112 18zM7.758 17.303a.75.75 0 00-1.061-1.06l-1.591 1.59a.75.75 0 001.06 1.061l1.591-1.59zM6 12a.75.75 0 01-.75.75H3a.75.75 0 010-1.5h2.25A.75.75 0 016 12zM6.697 7.757a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 00-1.061 1.06l1.59 1.591z"/>
            </svg>
            <svg class="moon-icon" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
                <path d="M9.528 1.718a.75.75 0 01.162.819A8.97 8.97 0 009 6a9 9 0 009 9 8.97 8.97 0 003.463-.69.75.75 0 01.981.98 10.503 10.503 0 01-9.694 6.46c-5.799 0-10.5-4.701-10.5-10.5 0-4.368 2.667-8.112 6.46-9.694a.75.75 0 01.818.162z"/>
            </svg>
        `;

        // Add click event
        themeToggle.addEventListener('click', () => {
            this.toggleTheme();
        });

        // Add keyboard support
        themeToggle.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.toggleTheme();
            }
        });

        // Insert before the first child of header actions
        headerActions.insertBefore(themeToggle, headerActions.firstChild);
    }

    updateThemeToggle() {
        const themeToggle = document.querySelector('.theme-toggle');
        if (!themeToggle) return;

        const sunIcon = themeToggle.querySelector('.sun-icon');
        const moonIcon = themeToggle.querySelector('.moon-icon');
        
        if (this.theme === 'dark') {
            themeToggle.setAttribute('aria-label', 'Switch to light mode');
            themeToggle.setAttribute('title', 'Switch to light mode');
            sunIcon.style.display = 'block';
            moonIcon.style.display = 'none';
        } else {
            themeToggle.setAttribute('aria-label', 'Switch to dark mode');
            themeToggle.setAttribute('title', 'Switch to dark mode');
            sunIcon.style.display = 'none';
            moonIcon.style.display = 'block';
        }
    }

    listenForSystemTheme() {
        // Check if user prefers dark mode
        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
        
        const handleChange = (e) => {
            // Only auto-switch if user hasn't manually set a preference
            if (!localStorage.getItem('theme')) {
                this.setTheme(e.matches ? 'dark' : 'light');
            }
        };

        mediaQuery.addEventListener('change', handleChange);
    }

    announceThemeChange(theme) {
        // Create a live region for screen reader announcements
        let liveRegion = document.getElementById('theme-announcement');
        if (!liveRegion) {
            liveRegion = document.createElement('div');
            liveRegion.id = 'theme-announcement';
            liveRegion.setAttribute('aria-live', 'polite');
            liveRegion.setAttribute('aria-atomic', 'true');
            liveRegion.style.position = 'absolute';
            liveRegion.style.left = '-10000px';
            liveRegion.style.width = '1px';
            liveRegion.style.height = '1px';
            liveRegion.style.overflow = 'hidden';
            document.body.appendChild(liveRegion);
        }

        liveRegion.textContent = `Switched to ${theme} mode`;
    }
}

// Accessibility enhancements
class AccessibilityManager {
    constructor() {
        this.init();
    }

    init() {
        this.addSkipLink();
        this.enhanceKeyboardNavigation();
        this.addFocusIndicators();
        this.enhanceImages();
        this.addLiveRegions();
    }

    addSkipLink() {
        const skipLink = document.createElement('a');
        skipLink.href = '#main-content';
        skipLink.className = 'skip-link';
        skipLink.textContent = 'Skip to main content';
        
        // Insert at the beginning of the body
        document.body.insertBefore(skipLink, document.body.firstChild);
        
        // Add main content ID if it doesn't exist
        const mainContent = document.querySelector('.gh-main') || document.querySelector('main');
        if (mainContent && !mainContent.id) {
            mainContent.id = 'main-content';
        }
    }

    enhanceKeyboardNavigation() {
        // Add keyboard navigation for cards
        const cards = document.querySelectorAll('.gh-card-link');
        cards.forEach(card => {
            card.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    card.click();
                }
            });
        });

        // Add keyboard navigation for menu items
        const menuItems = document.querySelectorAll('.gh-head-menu a, .gh-foot-menu a');
        menuItems.forEach(item => {
            item.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    item.click();
                }
            });
        });
    }

    addFocusIndicators() {
        // Ensure all interactive elements have proper focus indicators
        const interactiveElements = document.querySelectorAll('a, button, input, textarea, select, [tabindex]');
        
        interactiveElements.forEach(element => {
            if (!element.hasAttribute('tabindex')) {
                element.setAttribute('tabindex', '0');
            }
        });
    }

    enhanceImages() {
        // Add alt text to images that don't have it
        const images = document.querySelectorAll('img:not([alt])');
        images.forEach(img => {
            // Skip decorative images
            if (img.classList.contains('decorative') || img.role === 'presentation') {
                img.setAttribute('alt', '');
                img.setAttribute('role', 'presentation');
            } else {
                // Try to generate alt text from filename or context
                const filename = img.src.split('/').pop().split('.')[0];
                img.setAttribute('alt', filename.replace(/[-_]/g, ' '));
            }
        });
    }

    addLiveRegions() {
        // Add live regions for dynamic content
        const liveRegion = document.createElement('div');
        liveRegion.setAttribute('aria-live', 'polite');
        liveRegion.setAttribute('aria-atomic', 'true');
        liveRegion.style.position = 'absolute';
        liveRegion.style.left = '-10000px';
        liveRegion.style.width = '1px';
        liveRegion.style.height = '1px';
        liveRegion.style.overflow = 'hidden';
        liveRegion.id = 'live-region';
        document.body.appendChild(liveRegion);
    }
}

// Parallax functionality
function initParallax() {
    if (typeof jarallax !== 'undefined') {
        jarallax(document.querySelectorAll('.has-parallax-feed .gh-card'), {
            speed: 0.8,
        });
    }
}

// Background about section initialization
function initBackgroundAbout() {
    if (!document.body.classList.contains('has-background-about')) return;

    const about = document.querySelector('.gh-about');
    if (!about) return;

    const image = about.querySelector('.gh-about-image');
    if (!image) return;

    if (!image.naturalWidth) {
        if (typeof imagesLoaded !== 'undefined') {
            imagesLoaded(image, function () {
                about.style.setProperty('--about-height', image.clientWidth * image.naturalHeight / image.naturalWidth + 'px');
                about.classList.add('initialized');
            });
        }
    } else {
        about.style.setProperty('--about-height', image.clientWidth * image.naturalHeight / image.naturalWidth + 'px');
        about.classList.add('initialized');
    }
}

// Comments toggle functionality
function initCommentsToggle() {
    const toggle = document.querySelector('[data-toggle-comments]');
    if (!toggle) return;

    toggle.addEventListener('click', function () {
        document.body.classList.toggle('comments-opened');
        
        // Announce to screen readers
        const liveRegion = document.getElementById('live-region');
        if (liveRegion) {
            const isOpened = document.body.classList.contains('comments-opened');
            liveRegion.textContent = `Comments ${isOpened ? 'opened' : 'closed'}`;
        }
    });
}

// Emoji enhancement
function enhanceEmojis() {
    const element = document.querySelector('.gh-article-excerpt');
    if (!element) return;

    let text = element.textContent;
    const emojiRE = /\p{EPres}|\p{ExtPict}/gu;

    const emojis = text.match(emojiRE);
    if (!emojis) return;

    emojis.forEach(function (emoji) {
        text = text.replace(emoji, `<span class="emoji" role="img" aria-label="emoji">${emoji}</span>`);
    });

    element.innerHTML = text;
}

// Pagination with accessibility
function initPagination() {
    if (typeof pagination !== 'undefined') {
        pagination(true, () => {
            initParallax();
            // Re-initialize accessibility features for new content
            new AccessibilityManager();
        });
    }
}

// Performance optimization
function optimizePerformance() {
    // Lazy load images
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });

        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }
}

// Menu ARIA state management
function initMenuAriaToggle() {
    const burger = document.querySelector('.gh-burger');
    const menu = document.getElementById('gh-head-menu');
    if (!burger || !menu) return;

    function setAriaExpanded(expanded) {
        burger.setAttribute('aria-expanded', expanded ? 'true' : 'false');
    }

    // Listen for click
    burger.addEventListener('click', function () {
        const isOpen = document.body.classList.toggle('menu-open');
        setAriaExpanded(isOpen);
    });

    // Optionally, close menu on Escape
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && document.body.classList.contains('menu-open')) {
            document.body.classList.remove('menu-open');
            setAriaExpanded(false);
        }
    });
}

// Contact and navigation management
class ContactManager {
    constructor() {
        this.init();
    }

    init() {
        this.setupContactLinks();
        this.setupFooterSocialIcons();
        this.filterFooterNavigation();
    }

    setupContactLinks() {
        // Handle all contact links (both primary and secondary navigation)
        const contactLinks = document.querySelectorAll('a[href="#contact"], a[href="#site-footer"], .gh-head-menu a, .gh-foot-menu a');
        
        contactLinks.forEach(link => {
            // Check if this is a contact link (either by href or text content)
            const isContactLink = this.isContactLink(link);
            
            if (isContactLink) {
                link.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.handleContactClick(link);
                });
            }
        });
    }

    isContactLink(link) {
        const href = link.getAttribute('href');
        const text = link.textContent.toLowerCase().trim();
        
        // Check for contact-related hrefs or text
        return href === '#contact' || 
               href === '#site-footer' || 
               text === 'contact' ||
               text.includes('contact');
    }

    handleContactClick(link) {
        const footer = document.getElementById('site-footer');
        if (!footer) return;

        // Close mobile menu if open
        this.closeMobileMenu();

        // Smooth scroll to footer
        footer.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });

        // Focus management for accessibility
        setTimeout(() => {
            this.focusFirstSocialLink();
        }, 500); // Wait for scroll to complete
    }

    closeMobileMenu() {
        // Close hamburger menu if open
        if (document.body.classList.contains('menu-open')) {
            document.body.classList.remove('menu-open');
            const burger = document.querySelector('.gh-burger');
            if (burger) {
                burger.setAttribute('aria-expanded', 'false');
            }
        }
    }

    focusFirstSocialLink() {
        // Find the first social link in the footer
        const firstSocialLink = document.querySelector('.gh-foot-menu a[href*="linkedin"], .gh-foot-menu a[href*="instagram"], .gh-foot-menu a[href*="facebook"], .gh-foot-menu a[href*="twitter"], .gh-foot-menu a[href*="bluesky"], .gh-foot-menu a[href*="mastodon"], .gh-foot-menu a[href*="youtube"], .gh-foot-menu a[href*="tiktok"], .gh-foot-menu a[href*="threads"]');
        
        if (firstSocialLink) {
            firstSocialLink.focus();
        } else {
            // Fallback to first link in footer
            const firstFooterLink = document.querySelector('.gh-foot-menu a');
            if (firstFooterLink) {
                firstFooterLink.focus();
            }
        }
    }

    setupFooterSocialIcons() {
        const footerMenu = document.querySelector('.gh-foot-menu');
        if (!footerMenu) return;

        const links = footerMenu.querySelectorAll('a');
        links.forEach(link => {
            const href = link.getAttribute('href');
            const text = link.textContent.toLowerCase().trim();
            
            // Check if this is a social media link
            const socialType = this.getSocialType(href, text);
            
            if (socialType) {
                this.renderSocialIcon(link, socialType);
            }
        });
    }

    getSocialType(href, text) {
        const socialPatterns = {
            'linkedin': /linkedin\.com|linkedin/i,
            'instagram': /instagram\.com|instagram/i,
            'facebook': /facebook\.com|facebook/i,
            'twitter': /twitter\.com|x\.com|twitter/i,
            'bluesky': /bsky\.app|bluesky/i,
            'mastodon': /mastodon\.|mastodon/i,
            'youtube': /youtube\.com|youtube/i,
            'tiktok': /tiktok\.com|tiktok/i,
            'threads': /threads\.net|threads/i
        };

        for (const [type, pattern] of Object.entries(socialPatterns)) {
            if (pattern.test(href) || pattern.test(text)) {
                return type;
            }
        }
        
        return null;
    }

    renderSocialIcon(link, socialType) {
        // Create icon element
        const icon = document.createElement('span');
        icon.className = `social-icon social-icon-${socialType}`;
        icon.setAttribute('aria-hidden', 'true');
        
        // Set icon SVG based on social type
        icon.innerHTML = this.getSocialIconSVG(socialType);
        
        // Clear existing content and add icon
        link.innerHTML = '';
        link.appendChild(icon);
        
        // Add accessible label
        link.setAttribute('aria-label', `Follow on ${socialType.charAt(0).toUpperCase() + socialType.slice(1)}`);
    }

    getSocialIconSVG(socialType) {
        const icons = {
            'linkedin': '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>',
            'instagram': '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>',
            'facebook': '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>',
            'twitter': '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>',
            'bluesky': '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.002 2a10 10 0 0 0-7.352 16.872l-.007-.004a.5.5 0 0 0 .7.7l.004.007A10 10 0 1 0 12.002 2Zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8Zm0-12a4 4 0 1 0 4 4 4 4 0 0 0-4-4Zm0 6a2 2 0 1 1 2-2 2 2 0 0 1-2 2Z"/></svg>',
            'mastodon': '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.008 2C5.478 2 1.5 5.478 1.5 5.478v3.022c0 1.5.75 2.25 2.25 2.25h1.5v3.75l3.75-3.75h6.75c1.5 0 2.25-.75 2.25-2.25V5.478S18.538 2 12.008 2zm-1.5 9.75v6h-3v-6h3zm6 0v6h-3v-6h3z"/></svg>',
            'youtube': '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>',
            'tiktok': '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>',
            'threads': '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.5 12.002c0-3.584.85-6.438 2.495-8.489C5.845 1.219 8.598.038 12.179.014h.007c3.581.024 6.334 1.205 8.184 3.509C22.65 5.56 23.5 8.414 23.5 12.002c0 3.584-.85 6.438-2.495 8.489-1.845 2.27-4.598 3.451-8.179 3.475zM12.186 22.5c3.207-.021 5.686-1.08 7.397-3.127C21.294 17.326 22.125 14.8 22.125 12.002c0-2.798-.831-5.324-2.542-7.371-1.711-2.047-4.19-3.106-7.397-3.127h-.007c-3.207.021-5.686 1.08-7.397 3.127C2.706 6.678 1.875 9.204 1.875 12.002c0 2.798.831 5.324 2.542 7.371 1.711 2.047 4.19 3.106 7.397 3.127h.007z"/></svg>'
        };
        
        return icons[socialType] || '';
    }

    filterFooterNavigation() {
        const footerMenu = document.querySelector('.gh-foot-menu');
        if (!footerMenu) return;

        const links = footerMenu.querySelectorAll('a');
        links.forEach(link => {
            const text = link.textContent.toLowerCase().trim();
            
            // Filter out primary navigation items
            const primaryNavItems = ['home', 'about', 'blog', 'posts', 'articles', 'news'];
            if (primaryNavItems.includes(text)) {
                link.style.display = 'none';
            }
        });
    }
}

// Initialize everything when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    // Initialize theme management
    new ThemeManager();
    
    // Initialize accessibility features
    new AccessibilityManager();
    
    // Initialize contact and navigation management
    new ContactManager();
    
    // Initialize existing functionality
    initParallax();
    initBackgroundAbout();
    initCommentsToggle();
    enhanceEmojis();
    initPagination();
    optimizePerformance();
    initMenuAriaToggle();
    
    // Enable smooth scrolling for all anchor links
    document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
        anchor.addEventListener('click', function(e) {
            var target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({behavior: 'smooth'});
                target.focus({preventScroll: true});
            }
        });
    });

    // Dynamic social icon detection in footer
    var approved = {
        'facebook': {icon: 'facebook', label: 'Follow me on Facebook'},
        'linkedin': {icon: 'linkedin', label: 'Follow me on LinkedIn'},
        'instagram': {icon: 'instagram', label: 'Follow me on Instagram'},
        'twitter': {icon: 'twitter', label: 'Follow me on Twitter'},
        'bluesky': {icon: 'bluesky', label: 'Follow me on Bluesky'},
        'threads': {icon: 'threads', label: 'Follow me on Threads'},
        'mastodon': {icon: 'mastodon', label: 'Follow me on Mastodon'},
        'youtube': {icon: 'youtube', label: 'Follow me on YouTube'},
        'tiktok': {icon: 'tiktok', label: 'Follow me on TikTok'}
    };
    var iconSvgs = {};
    Object.keys(approved).forEach(function(key) {
        var tpl = document.querySelector('template[data-icon-' + key + ']');
        if (tpl) iconSvgs[key] = tpl.innerHTML;
    });
    document.querySelectorAll('.gh-foot-menu a').forEach(function(link) {
        var label = link.textContent.trim().toLowerCase();
        if (approved[label]) {
            var icon = iconSvgs[label];
            if (icon) {
                link.innerHTML = icon;
                link.setAttribute('aria-label', approved[label].label);
            }
        }
    });

    // Hide commenter avatars from screen readers
    document.querySelectorAll('.gh-comments img, .gh-comments .avatar, .gh-comments [class*="avatar"]').forEach(function(img) {
        img.setAttribute('aria-hidden', 'true');
        img.setAttribute('role', 'presentation');
    });
    
    // Handle page visibility changes for better performance
    document.addEventListener('visibilitychange', function() {
        if (document.hidden) {
            // Pause animations and heavy operations when page is not visible
            document.body.classList.add('page-hidden');
        } else {
            document.body.classList.remove('page-hidden');
        }
    });
});
