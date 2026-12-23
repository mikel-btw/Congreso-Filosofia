"use strict";
(function () {
    const root = document.body.dataset.root ?? '';
    const current = document.body.dataset.page ?? '';
    const headerHtml = `<header class="sticky top-0 z-40 bg-vino-oscuro text-crema border-b border-vino-tinto">
      <div class="max-w-6xl mx-auto px-gutter-lg h-16 flex items-center justify-between gap-gutter-md">
        <a data-page="index" href="${root}index.html" class="flex items-center gap-gutter-sm text-crema hover:text-dorado-apagado transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-dorado-apagado">
          <span class="w-2 h-2 bg-dorado-apagado inline-block" aria-hidden="true"></span>
          <span data-design-text-token="title-md" class="font-headline text-title-lg tracking-tight">Congreso Filosofía</span>
        </a>

        <nav aria-label="Navegación principal" class="hidden md:flex items-center gap-gutter-xl">
          <a data-page="index" href="${root}index.html" class="font-label text-label-lg text-crema hover:text-dorado-apagado transition-colors duration-state-change py-gutter-xs">Inicio</a>
          <a data-page="ponencias" href="${root}src/pages/ponencias.html" class="font-label text-label-lg text-crema hover:text-dorado-apagado transition-colors duration-state-change py-gutter-xs">Ponencias</a>
          <a data-page="galeria" href="${root}src/pages/galeria.html" class="font-label text-label-lg text-crema hover:text-dorado-apagado transition-colors duration-state-change py-gutter-xs">Galería</a>
          <a data-page="nosotros" href="${root}src/pages/nosotros.html" class="font-label text-label-lg text-crema hover:text-dorado-apagado transition-colors duration-state-change py-gutter-xs">Nosotros</a>
          <a data-page="ediciones" href="${root}src/pages/ediciones.html" class="font-label text-label-lg text-crema hover:text-dorado-apagado transition-colors duration-state-change py-gutter-xs">Ediciones</a>
        </nav>

        <div class="flex items-center gap-gutter-sm">
        <button id="theme-btn" type="button" class="inline-flex items-center justify-center w-10 h-10 rounded border border-vino-tinto text-crema hover:border-dorado-apagado focus-visible:outline-2 focus-visible:outline-dorado-apagado">
          <span class="material-symbols-outlined text-title-lg" aria-hidden="true">dark_mode</span>
        </button>
        <button id="menu-open-btn" type="button" aria-label="Abrir menú de navegación" aria-expanded="false" aria-controls="mobile-drawer" class="md:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-vino-tinto text-crema hover:border-dorado-apagado focus-visible:outline-2 focus-visible:outline-dorado-apagado">
          <span class="material-symbols-outlined text-title-lg" aria-hidden="true">menu</span>
        </button>
        </div>
      </div>
    </header>

<div id="mobile-backdrop" class="fixed inset-0 z-50 bg-tinta/70 hidden" hidden></div>
<aside id="mobile-drawer" aria-label="Menú móvil" class="fixed top-0 left-0 z-50 min-h-[1024px] w-72 bg-vino-oscuro text-crema border-r border-vino-tinto p-gutter-lg flex flex-col gap-gutter-xl hidden" hidden data-stitch-vh="min-h-[1024px]===min-h-screen">
      <div class="flex items-center justify-between border-b border-vino-tinto pb-gutter-md">
        <span class="font-headline text-title-lg text-crema">Congreso Filosofía</span>
        <button id="menu-close-btn" type="button" aria-label="Cerrar menú" class="inline-flex items-center justify-center w-10 h-10 rounded border border-vino-tinto text-crema hover:border-dorado-apagado">
          <span class="material-symbols-outlined text-title-lg" aria-hidden="true">close</span>
        </button>
      </div>
      <nav class="flex flex-col gap-gutter-md items-start">
        <a data-page="index" href="${root}index.html" class="font-label text-label-lg text-crema hover:text-dorado-apagado py-gutter-xs">Inicio</a>
        <a data-page="ponencias" href="${root}src/pages/ponencias.html" class="font-label text-label-lg text-crema hover:text-dorado-apagado py-gutter-xs">Ponencias</a>
        <a data-page="galeria" href="${root}src/pages/galeria.html" class="font-label text-label-lg text-crema hover:text-dorado-apagado py-gutter-xs">Galería</a>
        <a data-page="nosotros" href="${root}src/pages/nosotros.html" class="font-label text-label-lg text-crema hover:text-dorado-apagado py-gutter-xs">Nosotros</a>
        <a data-page="ediciones" href="${root}src/pages/ediciones.html" class="font-label text-label-lg text-crema hover:text-dorado-apagado py-gutter-xs">Ediciones</a>
      </nav>
    </aside>`;
    const footerHtml = `<footer class="bg-vino-oscuro text-crema border-t border-vino-tinto">
      <div class="max-w-6xl mx-auto px-gutter-lg py-section-sm grid grid-cols-1 md:grid-cols-3 gap-gutter-xl">
        <div class="flex flex-col gap-gutter-sm">
          <span class="font-headline text-headline-sm text-crema">Congreso Filosofía</span>
          <p class="font-body text-body-sm text-crema-atenua">
            Institución Educativa José Celestino Mutis<br>Bucaramanga, Santander, Colombia
          </p>
        </div>
        <div class="flex flex-col gap-gutter-sm">
          <span class="font-label text-label-md text-dorado-apagado">CONTACTO</span>
          <a href="mailto:contacto@congresofilosofia.org" class="font-body text-body-sm text-crema hover:text-dorado-apagado transition-colors duration-state-change">contacto@congresofilosofia.org</a>
          <a href="https://instagram.com/filosofiacongreso_jcm" target="_blank" rel="noopener noreferrer" class="font-body text-body-sm text-crema hover:text-dorado-apagado transition-colors duration-state-change">Instagram: @filosofiacongreso_jcm</a>
        </div>
        <nav aria-label="Menú del pie de página" class="flex flex-col gap-gutter-xs">
          <span class="font-label text-label-md text-dorado-apagado mb-gutter-xs">NAVEGACIÓN</span>
          <a data-page="index" href="${root}index.html" class="font-body text-body-sm text-crema hover:text-dorado-apagado">Inicio</a>
          <a data-page="ponencias" href="${root}src/pages/ponencias.html" class="font-body text-body-sm text-crema hover:text-dorado-apagado">Ponencias</a>
          <a data-page="galeria" href="${root}src/pages/galeria.html" class="font-body text-body-sm text-crema hover:text-dorado-apagado">Galería</a>
          <a data-page="nosotros" href="${root}src/pages/nosotros.html" class="font-body text-body-sm text-crema hover:text-dorado-apagado">Nosotros</a>
          <a data-page="ediciones" href="${root}src/pages/ediciones.html" class="font-body text-body-sm text-crema hover:text-dorado-apagado">Ediciones</a>
        </nav>
      </div>
    </footer>`;
    function mount(id, html) {
        const slot = document.getElementById(id);
        if (slot)
            slot.outerHTML = html;
    }
    mount('site-header', headerHtml);
    mount('site-footer', footerHtml);
    document.querySelectorAll(`nav a[data-page="${current}"]`).forEach((link) => {
        link.setAttribute('aria-current', 'page');
        if (link.closest('footer'))
            return;
        link.classList.remove('text-crema', 'hover:text-dorado-apagado');
        link.classList.add('text-dorado-apagado');
        if (link.closest('header'))
            link.classList.add('border-b', 'border-dorado-apagado');
    });
    window.initThemeButton();
    const openBtn = document.getElementById('menu-open-btn');
    const closeBtn = document.getElementById('menu-close-btn');
    const drawer = document.getElementById('mobile-drawer');
    const backdrop = document.getElementById('mobile-backdrop');
    function setMenu(open) {
        for (const el of [drawer, backdrop]) {
            el.hidden = !open;
            el.classList.toggle('hidden', !open);
        }
        openBtn.setAttribute('aria-expanded', String(open));
        (open ? closeBtn : openBtn).focus();
    }
    openBtn.addEventListener('click', () => setMenu(true));
    closeBtn.addEventListener('click', () => setMenu(false));
    backdrop.addEventListener('click', () => setMenu(false));
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !drawer.hidden)
            setMenu(false);
    });
})();
