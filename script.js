const CatalogMenu = (function() {
    let menu = null;
    let activePane = 0;

    function open(index) {
        if (index === activePane) {
            return;
        }

        menu.querySelectorAll('.is-active').forEach((el) => el.classList.remove('is-active'));
        menu.querySelector('[data-menu-nav] > :nth-child('+index+')').classList.add('is-active');

        const pane = menu.querySelector('[data-menu-pane]:nth-child('+(index + 1)+')');
        if (pane) {
            pane.classList.add('is-active');
        }

        activePane = index;
    }

    return {
        init(selector) {
            menu = document.querySelector(selector);

            const element = menu.querySelector('.catalog-menu__pane.is-active');
            activePane = [...element.parentElement.children].indexOf(element);

            menu.querySelector('[data-menu-nav] > *:nth-child('+activePane+')').classList.add('is-active');
            
            menu.querySelectorAll('.catalog-menu__tab').forEach(function(tab) {
                tab.addEventListener('click', function(e) {
                    e.preventDefault();
                    
                    let index = [...e.currentTarget.parentElement.children].indexOf(e.currentTarget);
                    open(index + 1);
                });
            });
            
        },
        open(index) {
            open(index);
        }
    };
})();

document.addEventListener('DOMContentLoaded', () => CatalogMenu.init('.catalog-menu'));