document.addEventListener('DOMContentLoaded', function() {
    'use strict';

    const projectImages = {
        resume: [
            'assets/img/personalsite1.webp',
            'assets/img/personalsite2.webp',
            'assets/img/personalsite3.webp',
            'assets/img/personalsite4.webp',
            'assets/img/personalsite5.webp'
        ],
        store: [
            'assets/img/phone1.webp',
            'assets/img/phone2.webp',
            'assets/img/phone3.webp',
            'assets/img/phone4.webp',
            'assets/img/phone5.webp'
        ],
        shefa: [
            'assets/img/clinic1.webp',
            'assets/img/clinic2.webp',
            'assets/img/clinic3.webp',
            'assets/img/clinic4.webp',
            'assets/img/clinic5.webp'
        ],
        vpn: [
            'assets/img/miniapp1.webp',
            'assets/img/miniapp2.webp',
            'assets/img/miniapp3.webp',
            'assets/img/miniapp4.webp',
            'assets/img/miniapp5.webp'
        ],
        paperfind: [
            'assets/img/paperfind.png',
            'assets/img/paperfind2.png'
        ],
        payesafar: [
            'assets/img/payesafar1.png',
            'assets/img/payesafar2.png',
            'assets/img/payesafar3.png',
            'assets/img/payesafar4.png',
            'assets/img/payesafar5.png',
            'assets/img/payesafar6.png'
        ]
    };

    const modal = document.getElementById('galleryModal');
    const modalImg = document.getElementById('galleryImage');
    const closeBtn = document.querySelector('.gallery-close');
    const prevBtn = document.querySelector('.gallery-prev');
    const nextBtn = document.querySelector('.gallery-next');
    const counter = document.getElementById('galleryCounter');
    const projectThumbs = document.querySelectorAll('.project-thumb[data-project]');

    if (!modal || !modalImg || !closeBtn || !prevBtn || !nextBtn || !counter) {
        return;
    }

    let currentIndex = 0;
    let images = [];
    let isTransitioning = false;
    let lastFocusedElement = null;
    let transitionTimer = null;

    function updateImage() {
        if (images.length === 0 || isTransitioning) return;

        isTransitioning = true;
        modalImg.classList.remove('active');

        window.clearTimeout(transitionTimer);
        transitionTimer = window.setTimeout(function() {
            modalImg.src = images[currentIndex];
            modalImg.alt = 'نمونه کار پروژه - عکس ' + (currentIndex + 1);
            counter.textContent = (currentIndex + 1) + ' / ' + images.length;

            window.setTimeout(function() {
                modalImg.classList.add('active');
                isTransitioning = false;
            }, 50);
        }, 180);
    }

    function openGallery(projectId) {
        if (!projectImages[projectId] || projectImages[projectId].length === 0) {
            console.warn('No images found for project:', projectId);
            return;
        }

        lastFocusedElement = document.activeElement;
        images = projectImages[projectId];
        currentIndex = 0;
        isTransitioning = false;

        modal.classList.add('active');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        closeBtn.focus();
        updateImage();
    }

    function closeGallery() {
        modal.classList.remove('active');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        modalImg.classList.remove('active');
        window.clearTimeout(transitionTimer);
        isTransitioning = false;

        if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
            lastFocusedElement.focus();
        }
    }

    function nextImage() {
        if (images.length === 0 || isTransitioning) return;
        currentIndex = (currentIndex + 1) % images.length;
        updateImage();
    }

    function prevImage() {
        if (images.length === 0 || isTransitioning) return;
        currentIndex = (currentIndex - 1 + images.length) % images.length;
        updateImage();
    }

    function handleKeydown(event) {
        if (!modal.classList.contains('active')) return;

        switch (event.key) {
            case 'Escape':
                closeGallery();
                break;
            case 'ArrowRight':
                event.preventDefault();
                nextImage();
                break;
            case 'ArrowLeft':
                event.preventDefault();
                prevImage();
                break;
        }
    }

    projectThumbs.forEach(function(thumb) {
        thumb.addEventListener('click', function(event) {
            if (event.target.closest('a')) return;
            openGallery(this.dataset.project);
        });

        thumb.addEventListener('keydown', function(event) {
            if (event.key !== 'Enter' && event.key !== ' ') return;
            event.preventDefault();
            openGallery(this.dataset.project);
        });
    });

    closeBtn.addEventListener('click', closeGallery);
    modal.addEventListener('click', function(event) {
        if (event.target === modal) closeGallery();
    });
    nextBtn.addEventListener('click', nextImage);
    prevBtn.addEventListener('click', prevImage);
    document.addEventListener('keydown', handleKeydown);

    console.log('✅ Gallery module loaded successfully.');
});
