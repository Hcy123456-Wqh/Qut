(function() {
    'use strict';

    function initCarousel() {
        const containers = document.querySelectorAll('.hero-image-container');
        containers.forEach(function(container) {
            const images = container.querySelectorAll('.carousel-img');
            if (images.length > 1) {
                let idx = 0;
                setInterval(function() {
                    images[idx].classList.remove('active');
                    idx = (idx + 1) % images.length;
                    images[idx].classList.add('active');
                }, 4000);
            }
        });
    }

    let lightboxEl = null;
    let lightboxImgEl = null;
    let lightboxCaptionEl = null;
    let lightboxPrevBtn = null;
    let lightboxNextBtn = null;
    let lightboxImages = [];
    let lightboxIdx = 0;

    function createLightbox() {
        if (lightboxEl) return lightboxEl;
        lightboxEl = document.createElement('div');
        lightboxEl.className = 'lightbox';
        lightboxEl.innerHTML = '<span class="lightbox-close" aria-label="关闭">&times;</span>' +
            '<span class="lightbox-nav lightbox-prev" aria-label="上一张">&#10094;</span>' +
            '<span class="lightbox-nav lightbox-next" aria-label="下一张">&#10095;</span>' +
            '<div class="lightbox-content"><img class="lightbox-img" src="" alt=""><div class="lightbox-caption"></div></div>';
        document.body.appendChild(lightboxEl);

        lightboxImgEl = lightboxEl.querySelector('.lightbox-img');
        lightboxCaptionEl = lightboxEl.querySelector('.lightbox-caption');
        lightboxPrevBtn = lightboxEl.querySelector('.lightbox-prev');
        lightboxNextBtn = lightboxEl.querySelector('.lightbox-next');

        lightboxEl.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
        lightboxPrevBtn.addEventListener('click', function(e) { e.stopPropagation(); lightboxPrev(); });
        lightboxNextBtn.addEventListener('click', function(e) { e.stopPropagation(); lightboxNext(); });
        lightboxEl.addEventListener('click', function(e) { if (e.target === lightboxEl) closeLightbox(); });
        document.addEventListener('keydown', function(e) {
            if (!lightboxEl.classList.contains('active')) return;
            if (e.key === 'Escape') closeLightbox();
            else if (e.key === 'ArrowLeft') lightboxPrev();
            else if (e.key === 'ArrowRight') lightboxNext();
        });
        return lightboxEl;
    }

    function openLightbox(imgList, startIdx) {
        lightboxImages = imgList;
        lightboxIdx = startIdx;
        updateLightboxDisplay();
        lightboxEl.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        if (lightboxEl) lightboxEl.classList.remove('active');
        document.body.style.overflow = '';
    }

    function updateLightboxDisplay() {
        if (!lightboxImages[lightboxIdx]) return;
        lightboxImgEl.src = lightboxImages[lightboxIdx].src;
        lightboxImgEl.alt = lightboxImages[lightboxIdx].alt || '';
        lightboxCaptionEl.textContent = lightboxImages[lightboxIdx].alt || '';
        lightboxPrevBtn.style.display = lightboxImages.length > 1 ? 'flex' : 'none';
        lightboxNextBtn.style.display = lightboxImages.length > 1 ? 'flex' : 'none';
    }

    function lightboxPrev() {
        lightboxIdx = (lightboxIdx - 1 + lightboxImages.length) % lightboxImages.length;
        updateLightboxDisplay();
    }

    function lightboxNext() {
        lightboxIdx = (lightboxIdx + 1) % lightboxImages.length;
        updateLightboxDisplay();
    }

    function shouldSkipImage(img) {
        if (!img) return true;
        if (img.classList.contains('logo')) return true;
        if (img.classList.contains('lightbox-img')) return true;
        return false;
    }

    function handleImageClick(e) {
        const img = e.target;
        if (!(img instanceof HTMLImageElement)) return;
        if (shouldSkipImage(img)) return;
        if (img.closest('a')) return;

        e.preventDefault();
        e.stopPropagation();

        if (!lightboxEl) {
            createLightbox();
        }

        if (img.classList.contains('carousel-img')) {
            const container = img.closest('.hero-image-container');
            if (container) {
                const carouselImgs = container.querySelectorAll('.carousel-img');
                const imgList = [];
                for (let i = 0; i < carouselImgs.length; i++) imgList.push(carouselImgs[i]);
                const idx = imgList.indexOf(img);
                openLightbox(imgList, idx >= 0 ? idx : 0);
                return;
            }
        }

        const allImages = document.querySelectorAll('img');
        const regularList = [];
        for (let i = 0; i < allImages.length; i++) {
            if (!shouldSkipImage(allImages[i]) && !allImages[i].closest('a')) {
                if (!allImages[i].classList.contains('carousel-img') || allImages[i].classList.contains('active')) {
                    regularList.push(allImages[i]);
                }
            }
        }
        const idx = regularList.indexOf(img);
        openLightbox(regularList, idx >= 0 ? idx : 0);
    }

    function initImageLightbox() {
        createLightbox();
        document.addEventListener('click', handleImageClick, true);

        const allImages = document.querySelectorAll('img');
        for (let i = 0; i < allImages.length; i++) {
            const img = allImages[i];
            if (shouldSkipImage(img)) continue;
            if (img.closest('a')) continue;
            img.classList.add('clickable');
            img.style.cursor = 'zoom-in';
        }
    }

    function initTypewriter() {
        const typeElements = document.querySelectorAll('.typewriter');
        typeElements.forEach(function(el) {
            const text = el.getAttribute('data-text') || el.textContent;
            el.textContent = '';
            let charIndex = 0;

            function typeChar() {
                if (charIndex < text.length) {
                    el.textContent += text.charAt(charIndex);
                    charIndex++;
                    setTimeout(typeChar, 120);
                } else {
                    setTimeout(function() {
                        charIndex = 0;
                        el.textContent = '';
                        setTimeout(typeChar, 800);
                    }, 2500);
                }
            }

            setTimeout(typeChar, 1200);
        });
    }

    function initStatCounting() {
        const statNums = document.querySelectorAll('.hero-stat-num');
        statNums.forEach(function(el) {
            const text = el.textContent.trim();
            const suffixMatch = text.match(/(\d+)([^\d]*)/);
            if (!suffixMatch) return;
            const target = parseInt(suffixMatch[1]);
            const suffix = suffixMatch[2] || '';
            let current = 0;
            const duration = 1800;
            const steps = 40;
            const stepDuration = duration / steps;
            const increment = target / steps;
            el.textContent = '0' + suffix;

            function updateCount() {
                current += increment;
                if (current >= target) {
                    el.textContent = target + suffix;
                } else {
                    el.textContent = Math.floor(current) + suffix;
                    setTimeout(updateCount, stepDuration);
                }
            }

            setTimeout(updateCount, 1200);
        });
    }

    function initScrollAnimation() {
        var animatedSelectors = '.scroll-animate, .scroll-animate-left, .scroll-animate-right, .scroll-animate-scale, .scroll-animate-fade, .scroll-animate-img';
        var extraSelectors = '.gallery-artwork, .program-card, .content-block, .info-card, .news-card, .achievement-card, .news-item, .achievement-item, .programs-item';

        var sections = document.querySelectorAll('section.scroll-animate');
        sections.forEach(function(section) {
            section.classList.remove('scroll-animate');

            var title = section.querySelector('.section-title-wrap, h2');
            if (title) {
                title.classList.add('scroll-animate-fade');
            }

            if (section.id === 'overview') {
                var imgWrap = section.querySelector('.overview-image-wrap');
                if (imgWrap) {
                    imgWrap.classList.add('scroll-animate-left');
                    imgWrap.classList.add('delay-1');
                }
                var textWrap = section.querySelector('.overview-text-wrap');
                if (textWrap) {
                    textWrap.classList.add('scroll-animate-right');
                    textWrap.classList.add('delay-2');
                }
            }

            var gridItems = section.querySelectorAll('.news-item, .achievement-item, .programs-item, .program-card');
            gridItems.forEach(function(item, idx) {
                if (idx % 2 === 0) {
                    item.classList.add('scroll-animate-left');
                } else {
                    item.classList.add('scroll-animate-right');
                }
                if (idx < 6) {
                    item.classList.add('delay-' + (idx + 1));
                }
            });

            if (section.id !== 'overview') {
                var paragraphs = section.querySelectorAll('p');
                paragraphs.forEach(function(p, idx) {
                    p.classList.add('scroll-animate');
                    if (idx < 4) {
                        p.classList.add('delay-' + (idx + 2));
                    }
                });
            }

            if (section.id !== 'overview') {
                var imgContainer = section.querySelector('.overview-image-container, .hero-image-container');
                if (imgContainer) {
                    imgContainer.classList.add('scroll-animate-scale');
                }
            }
        });

        var extraElements = document.querySelectorAll(extraSelectors);
        extraElements.forEach(function(el) {
            if (!el.classList.contains('scroll-animate') &&
                !el.classList.contains('scroll-animate-left') &&
                !el.classList.contains('scroll-animate-right') &&
                !el.classList.contains('scroll-animate-scale') &&
                !el.classList.contains('scroll-animate-fade') &&
                !el.classList.contains('scroll-animate-img')) {
                el.classList.add('scroll-animate');
            }
        });

        var galleryGrids = document.querySelectorAll('.gallery-grid');
        for (var g = 0; g < galleryGrids.length; g++) {
            var gridChildren = galleryGrids[g].querySelectorAll('.gallery-artwork, .info-card, .program-card');
            for (var c = 0; c < gridChildren.length; c++) {
                gridChildren[c].classList.remove('scroll-animate');
                if (c % 2 === 0) {
                    gridChildren[c].classList.add('scroll-animate-left');
                } else {
                    gridChildren[c].classList.add('scroll-animate-right');
                }
                if (c < 7) {
                    gridChildren[c].classList.add('delay-' + (c + 1));
                }
            }
        }

        var animatedElements = document.querySelectorAll(animatedSelectors);

        if (!('IntersectionObserver' in window)) {
            animatedElements.forEach(function(el) { el.classList.add('animate-active'); });
            return;
        }

        var observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-active');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -80px 0px'
        });

        animatedElements.forEach(function(el) { observer.observe(el); });
    }

    var PROGRAM_DATA = {
        '视觉传达设计': {
            title: '视觉传达设计',
            subtitle: 'Visual Communication Design',
            desc: '视觉传达设计专业致力于培养具备国际视野和创新思维的平面设计人才。本专业涵盖品牌视觉系统设计、平面设计、数字媒体设计、包装设计、书籍装帧等多个方向，注重传统美学与现代技术的融合，强调设计思维与商业价值的统一。学生将系统学习设计理论、创意思维、视觉表现等核心课程，培养独立完成综合性设计项目的能力。',
            features: ['品牌视觉系统设计', '平面广告设计', '数字媒体设计', '包装设计', '书籍装帧设计', 'UI/UX设计', '插画设计', '文创产品设计']
        },
        '产品设计': {
            title: '产品设计',
            subtitle: 'Product Design',
            desc: '产品设计专业以"设计为人"为核心理念，培养兼具创新意识与工匠精神的产品设计人才。本专业涵盖工业产品设计、文创产品设计、智能产品设计、交互设计等方向，注重用户研究、形态创新、材料工艺与制造技术的有机结合。学生将通过大量实践项目，掌握从市场调研、概念设计到产品落地的完整流程，培养跨学科协作能力与可持续设计思维。',
            features: ['工业产品设计', '文创产品设计', '智能产品设计', '交互设计', '用户体验研究', 'CMF设计', '产品原型制作', '设计管理']
        },
        '服装与服饰设计': {
            title: '服装与服饰设计',
            subtitle: 'Fashion Design',
            desc: '服装与服饰设计专业致力于培养具有时尚敏锐度和创新能力的服装设计人才。本专业涵盖服装设计、服饰品设计、时尚创意策划等方向，注重传统文化元素与现代时尚潮流的融合，强调设计思维与工艺技术的并重。学生将系统学习服装设计理论、服装制版、面料工艺、时尚营销等核心课程，通过大量实践项目培养独立设计与制作能力，为时尚行业输送专业人才。',
            features: ['服装设计', '服饰品设计', '服装制版', '面料改造', '时尚插画', '品牌策划', '时尚买手', '形象设计']
        }
    };

    function initProgramModal() {
        var modal = document.getElementById('program-modal');
        if (!modal) {
            console.error('program-modal not found');
            return;
        }
        console.log('program-modal found, initializing...');

        var overlay = modal.querySelector('.modal-overlay');
        var closeBtn = modal.querySelector('.modal-close');
        var modalImg = document.getElementById('modal-img');
        var modalTitle = document.getElementById('modal-title');
        var modalSubtitle = document.getElementById('modal-subtitle');
        var modalDesc = document.getElementById('modal-desc');
        var modalFeatures = document.getElementById('modal-features');

        function openModal(card) {
            var title = card.querySelector('h3').textContent.trim();
            var data = PROGRAM_DATA[title];
            if (!data) {
                console.error('No data found for:', title);
                return;
            }
            console.log('Opening modal for:', title);

            var img = card.querySelector('img');
            if (modalImg && img) {
                modalImg.src = img.src;
                modalImg.alt = img.alt;
            }
            if (modalTitle) {
                modalTitle.textContent = data.title;
                console.log('Set title:', data.title);
            }
            if (modalSubtitle) {
                modalSubtitle.textContent = data.subtitle;
                console.log('Set subtitle:', data.subtitle);
            }

            if (modalDesc) {
                modalDesc.innerHTML = '<p>' + data.desc + '</p>';
                console.log('Set description length:', data.desc.length);
            }

            if (modalFeatures && data.features) {
                var featuresHtml = '<h4>专业方向</h4><ul>';
                data.features.forEach(function(feature) {
                    featuresHtml += '<li>' + feature + '</li>';
                });
                featuresHtml += '</ul>';
                modalFeatures.innerHTML = featuresHtml;
                console.log('Set features:', data.features.length, 'items');
            }

            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
            console.log('Program modal opened:', title);
        }

        function closeModal() {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }

        var cards = document.querySelectorAll('.program-card');
        console.log('Found program cards:', cards.length);
        cards.forEach(function(card) {
            if (card.querySelector('a') || card.classList.contains('program-card-featured')) return;
            card.style.cursor = 'pointer';
            card.style.border = '2px dashed var(--accent-primary)';
        });

        document.addEventListener('click', function(e) {
            console.log('Document click event triggered');
            var card = e.target.closest('.program-card');
            if (!card) {
                console.log('No program-card found in click target');
                return;
            }
            console.log('Found program-card:', card.querySelector('h3').textContent);
            if (card.querySelector('a') || card.classList.contains('program-card-featured')) {
                console.log('Card has link or is featured, skipping');
                return;
            }
            openModal(card);
        });

        if (overlay) overlay.addEventListener('click', closeModal);
        if (closeBtn) closeBtn.addEventListener('click', closeModal);
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && modal.classList.contains('active')) {
                closeModal();
            }
        });
    }

    document.addEventListener('DOMContentLoaded', function() {
        initCarousel();
        initImageLightbox();
        initTypewriter();
        initStatCounting();
        initScrollAnimation();
        initProgramModal();
        initSideNav();
    });

    function initSideNav() {
        var navItems = document.querySelectorAll('.side-nav-item');
        if (!navItems.length) return;

        var sections = [];
        for (var i = 0; i < navItems.length; i++) {
            var targetId = navItems[i].getAttribute('data-target');
            var section = document.getElementById(targetId);
            if (section) {
                sections.push({ id: targetId, el: section, navItem: navItems[i] });
            }
        }

        function setActive(id) {
            for (var i = 0; i < navItems.length; i++) {
                navItems[i].classList.remove('active');
            }
            for (var i = 0; i < sections.length; i++) {
                if (sections[i].id === id) {
                    sections[i].navItem.classList.add('active');
                    break;
                }
            }
        }

        function onScroll() {
            var scrollY = window.scrollY + window.innerHeight * 0.4;
            var currentId = sections[0].id;
            for (var i = 0; i < sections.length; i++) {
                if (sections[i].el.offsetTop <= scrollY) {
                    currentId = sections[i].id;
                }
            }
            setActive(currentId);
        }

        for (var i = 0; i < navItems.length; i++) {
            navItems[i].addEventListener('click', function() {
                var targetId = this.getAttribute('data-target');
                var targetEl = document.getElementById(targetId);
                if (targetEl) {
                    var top = targetEl.offsetTop - 80;
                    window.scrollTo({ top: top, behavior: 'smooth' });
                }
            });
        }

        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
    }
})();
