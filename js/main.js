document.addEventListener('DOMContentLoaded', () => {

    // --- Lógica para o Menu Hambúrguer ---
    const mobileMenuIcon = document.getElementById('mobile-menu-icon');
    const mobileNav = document.getElementById('mobile-nav');
    const overlay = document.getElementById('overlay');

    if (mobileMenuIcon && mobileNav && overlay) {
        mobileMenuIcon.addEventListener('click', () => {
            mobileNav.classList.toggle('active');
            overlay.classList.toggle('active');
        });

        overlay.addEventListener('click', () => {
            mobileNav.classList.remove('active');
            overlay.classList.remove('active');
        });

        const navLinks = mobileNav.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileNav.classList.remove('active');
                overlay.classList.remove('active');
            });
        });
    }

    // --- Função para inicializar carrosséis (unificada e corrigida) ---
    const setupCarousel = (wrapperId, prevBtnId, nextBtnId, intervalTime) => {
        const carouselWrapper = document.getElementById(wrapperId);
        const prevBtn = document.getElementById(prevBtnId);
        const nextBtn = document.getElementById(nextBtnId);

        if (!carouselWrapper || !prevBtn || !nextBtn) return;

        let currentIndex = 0;
        const slides = carouselWrapper.children;
        const totalSlides = slides.length;

        const updateCarousel = () => {
            if (totalSlides === 0) return;

            const isMainCarousel = wrapperId === 'main-carousel-wrapper';
            
            if (!isMainCarousel) {
                const slideWidth = slides[0].offsetWidth;
                const gap = 20;
                const moveAmount = slideWidth + gap;
                let offset = currentIndex * moveAmount;
                
                // Pega a largura do contêiner pai para saber o limite de rolagem
                const containerWidth = carouselWrapper.parentElement.offsetWidth;
                const totalContentWidth = (totalSlides * slideWidth) + ((totalSlides -1) * gap);
                const maxOffset = totalContentWidth - containerWidth;

                if (offset > maxOffset && maxOffset > 0) {
                    offset = maxOffset;
                    currentIndex = Math.floor(maxOffset / moveAmount);
                }

                carouselWrapper.style.transform = `translateX(-${offset}px)`;
            } else {
                const offset = -currentIndex * 100;
                carouselWrapper.style.transform = `translateX(${offset}%)`;
            }
        };

        const onResize = () => {
            currentIndex = 0;
            updateCarousel();
        };

        nextBtn.addEventListener('click', () => {
            currentIndex = (currentIndex + 1);
            if (currentIndex >= totalSlides) {
                currentIndex = totalSlides - 1;
            }
            updateCarousel();
        });

        prevBtn.addEventListener('click', () => {
            currentIndex = (currentIndex - 1);
            if (currentIndex < 0) {
                currentIndex = 0;
            }
            updateCarousel();
        });

        window.addEventListener('resize', onResize);
        
        let autoScrollInterval = setInterval(() => {
            if (currentIndex < totalSlides - 1) {
                currentIndex++;
            } else {
                currentIndex = 0;
            }
            updateCarousel();
        }, intervalTime);
        
        carouselWrapper.addEventListener('mouseenter', () => {
            clearInterval(autoScrollInterval);
        });

        carouselWrapper.addEventListener('mouseleave', () => {
            autoScrollInterval = setInterval(() => {
                if (currentIndex < totalSlides - 1) {
                    currentIndex++;
                } else {
                    currentIndex = 0;
                }
                updateCarousel();
            }, intervalTime);
        });

        updateCarousel(); // Inicializa o carrossel na carga da página
    };

    // Inicializa o carrossel de destaques (principal)
    setupCarousel('main-carousel-wrapper', 'main-prev-btn', 'main-next-btn', 8000);

    // Inicializa o carrossel de notícias (mais rápido)
    setupCarousel('news-carousel-wrapper', 'news-prev-btn', 'news-next-btn', 5000);

    // --- Lógica para o Ano no Rodapé ---
    const anoAtual = document.getElementById('ano-atual');
    if (anoAtual) {
        anoAtual.textContent = new Date().getFullYear();
    }
});