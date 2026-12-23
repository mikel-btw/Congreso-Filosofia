"use strict";
(function () {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const items = document.querySelectorAll('.gallery-item');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function () {
            const ed = this.getAttribute('data-edition');
            filterBtns.forEach(b => {
                const active = b === this;
                b.classList.toggle('bg-vino-tinto', active);
                b.classList.toggle('text-crema', active);
                b.classList.toggle('border-vino-tinto', active);
                b.classList.toggle('text-tinta-suave', !active);
                b.classList.toggle('border-outline-subtle', !active);
            });
            items.forEach(item => {
                const show = ed === 'todas' || item.getAttribute('data-edition') === ed;
                item.hidden = !show;
                item.classList.toggle('hidden', !show);
            });
        });
    });
    const triggers = Array.from(document.querySelectorAll('.lightbox-trigger'));
    const lightbox = document.getElementById('lightbox');
    const lbImg = document.getElementById('lb-img');
    const lbCaption = document.getElementById('lb-caption');
    const lbClose = document.getElementById('lb-close');
    const lbPrev = document.getElementById('lb-prev');
    const lbNext = document.getElementById('lb-next');
    let currentIdx = 0;
    function showLightbox(idx) {
        currentIdx = (idx + triggers.length) % triggers.length;
        const t = triggers[currentIdx];
        const img = t.querySelector('img');
        const cap = t.querySelector('figcaption span');
        lbImg.src = img.src;
        lbImg.alt = img.alt;
        lbCaption.textContent = cap ? cap.textContent : '';
        lightbox.hidden = false;
        lightbox.classList.remove('hidden');
        lbClose.focus();
    }
    function hideLightbox() {
        lightbox.hidden = true;
        lightbox.classList.add('hidden');
    }
    triggers.forEach((t, i) => t.addEventListener('click', () => showLightbox(i)));
    lbClose.addEventListener('click', hideLightbox);
    lbPrev.addEventListener('click', () => showLightbox(currentIdx - 1));
    lbNext.addEventListener('click', () => showLightbox(currentIdx + 1));
    document.addEventListener('keydown', e => {
        if (lightbox.hidden)
            return;
        if (e.key === 'Escape')
            hideLightbox();
        if (e.key === 'ArrowLeft')
            showLightbox(currentIdx - 1);
        if (e.key === 'ArrowRight')
            showLightbox(currentIdx + 1);
    });
})();
