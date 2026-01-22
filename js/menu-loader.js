// menu-loader.js
class MenuLoader {
    constructor() {
        this.menuContainer = document.getElementById('menu-container');
        if (!this.menuContainer) return;

        this.init();
    }

    async init() {
        await this.loadMenu();
        this.highlightActiveItem();
        this.adjustNavbarPosition();
    }

    async loadMenu() {
        try {
            const response = await fetch('menu.html');
            const html = await response.text();
            //console.log('Menu loaded successfully' + html);
            this.menuContainer.innerHTML = html;
        } catch (error) {
            console.error('Menu loading failed:', error);
        }
    }

    highlightActiveItem() {
        const currentPage = this.getCurrentPage();
        console.log('Current page detected:', currentPage);

        // Chercher dans le menu chargé
        const menuItems = this.menuContainer.querySelectorAll('.dropdown-item');

        menuItems.forEach(item => {
            const href = item.getAttribute('href');
            if (href && this.isSamePage(href, currentPage)) {
                item.classList.add('active');
                // Marquer aussi le parent dropdown
                const parentToggle = item.closest('.dropdown')?.querySelector('.dropdown-toggle');
                if (parentToggle) {
                    parentToggle.classList.add('active');
                }
            }
        });
    }

    getCurrentPage() {
        return window.location.pathname.split('/').pop() || 'index.html';
    }

    isSamePage(href, currentPage) {
        // Gestion basique
        if (href === currentPage) return true;

        // Gestion des ancres
        if (href.startsWith(currentPage + '#')) return true;

        // Gestion de index.html comme page par défaut
        if (currentPage === '' && href === 'index.html') return true;

        return false;
    }

    adjustNavbarPosition() {
        const topBar = document.querySelector('.top-bar');
        const navbar = this.menuContainer.querySelector('.navbar');

        if (topBar && navbar) {
            const topBarHeight = topBar.offsetHeight;
            navbar.style.top = topBarHeight + 'px';

            // Ajuster le padding du body
            const navbarHeight = navbar.offsetHeight;
            document.body.style.paddingTop = (topBarHeight + navbarHeight) + 'px';
        }
    }
}

// Initialiser quand le DOM est prêt
document.addEventListener('DOMContentLoaded', () => {
    new MenuLoader();
});