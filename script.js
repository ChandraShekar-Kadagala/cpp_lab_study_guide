document.addEventListener('DOMContentLoaded', () => {
    // 0. Splash Screen Logic
    const splashScreen = document.getElementById('splash-screen');
    const enterBtn = document.getElementById('enter-btn');
    if (splashScreen && enterBtn) {
        enterBtn.addEventListener('click', () => {
            splashScreen.classList.add('hidden');
        });
    }


    // 1. Copy to clipboard functionality
    const codeWrappers = document.querySelectorAll('.code-wrapper');
    
    codeWrappers.forEach(wrapper => {
        const copyBtn = wrapper.querySelector('.copy-btn');
        const codeBlock = wrapper.querySelector('code');
        
        if (copyBtn && codeBlock) {
            copyBtn.addEventListener('click', () => {
                const code = codeBlock.innerText;
                navigator.clipboard.writeText(code).then(() => {
                    const originalText = copyBtn.innerHTML;
                    copyBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg> Copied!`;
                    copyBtn.classList.add('copied');
                    
                    setTimeout(() => {
                        copyBtn.innerHTML = originalText;
                        copyBtn.classList.remove('copied');
                    }, 2000);
                });
            });
        }
    });

    // 2. SPA Tab Switching Logic
    const navLinks = document.querySelectorAll('.nav-links a');
    const sections = document.querySelectorAll('main section');
    const mainWrapper = document.querySelector('.main-wrapper');

    function switchTab(targetId) {
        // Remove active class from all links and sections
        navLinks.forEach(link => link.classList.remove('active'));
        sections.forEach(section => section.classList.remove('active'));

        // Add active class to target
        const targetLink = document.querySelector(`.nav-links a[href="${targetId}"]`);
        const targetSection = document.querySelector(targetId);

        if (targetLink && targetSection) {
            targetLink.classList.add('active');
            targetSection.classList.add('active');
            
            // Scroll to top of the main wrapper smoothly
            mainWrapper.scrollTo({ top: 0, behavior: 'smooth' });
        }
    }

    // Attach click events to sidebar links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            switchTab(targetId);

            // Close sidebar on mobile after clicking
            if (window.innerWidth <= 1024) {
                sidebar.classList.remove('open');
                updateMenuIcon(false);
            }
        });
    });

    // Handle initial hash in URL or default to first section
    if (window.location.hash) {
        switchTab(window.location.hash);
    } else {
        // Default to Gunshot section if no hash
        if(document.querySelector('#gunshot')) {
             switchTab('#gunshot');
        } else {
             switchTab('#section-a');
        }
    }

    // 3. Mobile Menu Toggle
    const menuToggle = document.getElementById('menuToggle');
    const sidebar = document.getElementById('sidebar');
    
    function updateMenuIcon(isOpen) {
        menuToggle.innerHTML = isOpen 
            ? '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>'
            : '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>';
    }

    if (menuToggle && sidebar) {
        menuToggle.addEventListener('click', () => {
            sidebar.classList.toggle('open');
            updateMenuIcon(sidebar.classList.contains('open'));
        });

        // Close sidebar when clicking outside on mobile
        document.addEventListener('click', (e) => {
            if (window.innerWidth <= 1024 && !sidebar.contains(e.target) && !menuToggle.contains(e.target)) {
                sidebar.classList.remove('open');
                updateMenuIcon(false);
            }
        });
    }
});
