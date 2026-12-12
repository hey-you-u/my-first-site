document.addEventListener('DOMContentLoaded', () => {
    const burgerBtn = document.getElementById('burgerBtn');
    const navMenu = document.getElementById('navMenu');

    if (burgerBtn && navMenu) {
        burgerBtn.addEventListener('click', () => {
            burgerBtn.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        navMenu.querySelectorAll('h3 a').forEach(link => {
            link.addEventListener('click', () => {
                burgerBtn.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    const dropdown = document.querySelector('.dropdown');
    const dropdownToggle = document.querySelector('.dropdown-toggle');

    if (dropdown && dropdownToggle) {
        dropdownToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            dropdown.classList.toggle('open');
        });

        document.addEventListener('click', (e) => {
            if (!dropdown.contains(e.target)) {
                dropdown.classList.remove('open');
            }
        });

        dropdown.querySelectorAll('.dropdown-menu a').forEach(item => {
            item.addEventListener('click', () => {
                dropdown.classList.remove('open');
                const tabIndex = item.getAttribute('data-open-tab');
                const targetTab = document.querySelector(`.tab-num[data-tab="${tabIndex}"]`);
                if (targetTab) {
                    targetTab.click();
                }
                if (burgerBtn && navMenu) {
                    burgerBtn.classList.remove('active');
                    navMenu.classList.remove('active');
                }
            });
        });
    }

    const carousel = document.getElementById('carousel');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    if (carousel && prevBtn && nextBtn) {
        const items = Array.from(carousel.children);
        items.forEach(item => {
            carousel.appendChild(item.cloneNode(true));
        });
        items.slice().reverse().forEach(item => {
            carousel.insertBefore(item.cloneNode(true), carousel.firstChild);
        });

        const getStep = () => {
            const img = carousel.querySelector('img');
            return img ? img.offsetWidth + 20 : 320;
        };

        const setInitialPosition = () => {
            carousel.style.scrollBehavior = 'auto';
            carousel.scrollLeft = getStep() * items.length;
            carousel.style.scrollBehavior = 'smooth';
        };

        setInitialPosition();

        let isScrolling = false;

        const moveCarousel = (direction) => {
            if (isScrolling) return;
            isScrolling = true;
            const step = getStep();
            carousel.scrollBy({ left: direction * step, behavior: 'smooth' });

            setTimeout(() => {
                const totalOriginalWidth = step * items.length;
                if (carousel.scrollLeft >= totalOriginalWidth * 2) {
                    carousel.style.scrollBehavior = 'auto';
                    carousel.scrollLeft -= totalOriginalWidth;
                    carousel.style.scrollBehavior = 'smooth';
                } else if (carousel.scrollLeft <= 0) {
                    carousel.style.scrollBehavior = 'auto';
                    carousel.scrollLeft += totalOriginalWidth;
                    carousel.style.scrollBehavior = 'smooth';
                }
                isScrolling = false;
            }, 380);
        };

        nextBtn.addEventListener('click', () => moveCarousel(1));
        prevBtn.addEventListener('click', () => moveCarousel(-1));
    }

    const tabBtns = document.querySelectorAll('.tab-num');
    const tabCards = document.querySelectorAll('.tab-card');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const index = Number(btn.getAttribute('data-tab'));
            if (!tabCards[index]) return;

            tabBtns.forEach(b => b.classList.remove('active'));
            tabCards.forEach(card => card.classList.remove('active'));

            btn.classList.add('active');
            tabCards[index].classList.add('active');
        });
    });

    const faqItems = document.querySelectorAll('.faq_item');
    faqItems.forEach(item => {
        const summary = item.querySelector('.faq_q');
        const content = item.querySelector('p');
        if (!summary || !content) return;

        summary.addEventListener('click', (e) => {
            e.preventDefault();

            if (item.open) {
                const startHeight = content.offsetHeight;
                content.style.overflow = 'hidden';
                content.style.height = startHeight + 'px';
                content.style.transition = 'height 0.3s ease, opacity 0.3s ease';

                requestAnimationFrame(() => {
                    content.style.height = '0px';
                    content.style.opacity = '0';
                });

                setTimeout(() => {
                    item.removeAttribute('open');
                    content.style.height = '';
                    content.style.opacity = '';
                    content.style.overflow = '';
                    content.style.transition = '';
                }, 300);
            } else {
                faqItems.forEach(other => {
                    if (other !== item && other.open) {
                        other.querySelector('.faq_q').click();
                    }
                });

                item.setAttribute('open', '');
                const endHeight = content.offsetHeight;
                content.style.overflow = 'hidden';
                content.style.height = '0px';
                content.style.opacity = '0';
                content.style.transition = 'height 0.3s ease, opacity 0.3s ease';

                requestAnimationFrame(() => {
                    content.style.height = endHeight + 'px';
                    content.style.opacity = '1';
                });

                setTimeout(() => {
                    content.style.height = '';
                    content.style.overflow = '';
                    content.style.transition = '';
                }, 300);
            }
        });
    });

    const modalCookies = document.getElementById('modalCookies');
    const acceptCookiesBtn = document.getElementById('acceptCookies');
    const orderForm = document.querySelector('.order-form');
    const modalSuccess = document.getElementById('modalSuccess');
    const modals = document.querySelectorAll('.modal');

    if (modalCookies) {
        modalCookies.classList.add('active');
    }

    if (acceptCookiesBtn && modalCookies) {
        acceptCookiesBtn.addEventListener('click', () => {
            modalCookies.classList.remove('active');
        });
    }

    if (orderForm && modalSuccess) {
        orderForm.addEventListener('submit', (e) => {
            e.preventDefault();
            modalSuccess.classList.add('active');
            document.body.classList.add('no-scroll');
            orderForm.reset();
        });
    }

    document.querySelectorAll('.modal-close, .modal-close-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const parentModal = btn.closest('.modal');
            parentModal.classList.remove('active');
            if (parentModal === modalSuccess) {
                document.body.classList.remove('no-scroll');
            }
        });
    });

    modals.forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
                if (modal === modalSuccess) {
                    document.body.classList.remove('no-scroll');
                }
            }
        });
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 1024) {
            if (burgerBtn) burgerBtn.classList.remove('active');
            if (navMenu) navMenu.classList.remove('active');
            if (dropdown) dropdown.classList.remove('open');
        }
    });

    document.addEventListener('click', (e) => {
        if (navMenu && burgerBtn && !navMenu.contains(e.target) && !burgerBtn.contains(e.target)) {
            burgerBtn.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
});
