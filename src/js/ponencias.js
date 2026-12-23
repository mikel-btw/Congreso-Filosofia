"use strict";
(function () {
    const papers = [
        { id: 1, group: '11-1', title: 'La autonomía moral frente a la automatización del juicio', author: 'Valeria Gómez Ríos', sizeMb: 1.2, downloads: 142 },
        { id: 2, group: '11-1', title: 'Ciudadanía crítica y esfera pública en la escuela colombiana', author: 'Mateo Álvarez Pineda', sizeMb: 0.9, downloads: 98 },
        { id: 3, group: '11-1', title: 'El silencio como forma de resistencia política en Hannah Arendt', author: 'Sofía Martínez León', sizeMb: 1.5, downloads: 117 },
        { id: 4, group: '11-2', title: 'Verdad, posverdad y retórica digital en las redes contemporáneas', author: 'Julián David Torres', sizeMb: 1.1, downloads: 164 },
        { id: 5, group: '11-2', title: 'Ética del cuidado y responsabilidad intergeneracional', author: 'Camila Andrea Silva', sizeMb: 1.4, downloads: 89 },
        { id: 6, group: '11-2', title: 'El cuerpo y la técnica: apuntes desde la fenomenología', author: 'Daniel Felipe Rojas', sizeMb: 1.0, downloads: 73 },
        { id: 7, group: '11-3', title: 'Memoria territorial y justicia restaurativa en Santander', author: 'Laura Valentina Díaz', sizeMb: 1.7, downloads: 151 },
        { id: 8, group: '11-3', title: 'La pregunta por el sentido en la sociedad del rendimiento', author: 'Sebastián Ortiz Mora', sizeMb: 1.3, downloads: 129 },
        { id: 9, group: 'Invitados', title: 'Hospitalidad y alteridad en los márgenes urbanos', author: 'Instituto Caldas · Delegación', sizeMb: 1.6, downloads: 112 },
        { id: 10, group: 'Invitados', title: 'Educación estética y formación de la sensibilidad crítica', author: 'Escuela Normal Superior', sizeMb: 1.2, downloads: 94 }
    ];
    let activeGroup = '11-1';
    let query = '';
    let sortKey = 'title';
    let sortAsc = true;
    const tbody = document.getElementById('papers-tbody');
    const emptyState = document.getElementById('empty-state');
    const searchInput = document.getElementById('search-input');
    const tabs = document.querySelectorAll('.group-tab');
    const sortBtns = document.querySelectorAll('.sort-btn');
    function render() {
        const filtered = papers
            .filter(p => p.group === activeGroup && p.title.toLowerCase().includes(query.toLowerCase()))
            .sort((a, b) => {
            let cmp = 0;
            if (sortKey === 'title')
                cmp = a.title.localeCompare(b.title, 'es');
            else if (sortKey === 'size')
                cmp = a.sizeMb - b.sizeMb;
            else if (sortKey === 'downloads')
                cmp = a.downloads - b.downloads;
            return sortAsc ? cmp : -cmp;
        });
        if (filtered.length === 0) {
            tbody.innerHTML = '';
            emptyState.hidden = false;
            emptyState.classList.remove('hidden');
            return;
        }
        emptyState.hidden = true;
        emptyState.classList.add('hidden');
        tbody.innerHTML = filtered.map(p => `
          <tr class="hover:bg-surface-container transition-colors duration-state-change">
            <td class="py-gutter-md pr-gutter-md">
              <span class="font-body text-body-md text-tinta block">${p.title}</span>
              <span class="font-body text-body-sm text-tinta-suave">${p.author} · ${p.group}</span>
            </td>
            <td class="hidden md:table-cell py-gutter-md px-gutter-md font-mono text-mono-sm text-tinta-suave tabular-nums">${p.sizeMb.toFixed(1)} MB</td>
            <td class="hidden md:table-cell py-gutter-md px-gutter-md font-mono text-mono-sm text-tinta-suave tabular-nums">${p.downloads}</td>
            <td class="py-gutter-md pl-gutter-md text-right">
              <button type="button" data-download-id="${p.id}" aria-label="Descargar ponencia: ${p.title}" class="download-btn inline-flex items-center gap-gutter-xs px-gutter-sm md:px-gutter-md py-gutter-xs rounded border border-vino-tinto text-vino-tinto hover:bg-vino-tinto hover:text-crema transition-colors duration-state-change">
                <span class="material-symbols-outlined text-title-md" aria-hidden="true">download</span>
                <span class="hidden md:inline font-label text-label-lg">Descargar</span>
              </button>
            </td>
          </tr>
        `).join('');
        tbody.querySelectorAll('.download-btn').forEach(btn => {
            btn.addEventListener('click', function () {
                const id = Number(this.getAttribute('data-download-id'));
                const item = papers.find(x => x.id === id);
                if (item) {
                    item.downloads += 1;
                    render();
                }
            });
        });
    }
    tabs.forEach(tab => {
        tab.addEventListener('click', function () {
            activeGroup = this.getAttribute('data-group') ?? '';
            tabs.forEach(t => {
                const isSelected = t === this;
                t.setAttribute('aria-selected', String(isSelected));
                t.tabIndex = isSelected ? 0 : -1;
                t.classList.toggle('border-vino-tinto', isSelected);
                t.classList.toggle('text-vino-tinto', isSelected);
                t.classList.toggle('border-transparent', !isSelected);
                t.classList.toggle('text-on-surface-variant', !isSelected);
            });
            render();
        });
    });
    searchInput.addEventListener('input', function () {
        query = this.value;
        render();
    });
    sortBtns.forEach(btn => {
        btn.addEventListener('click', function () {
            const key = this.getAttribute('data-sort') ?? 'title';
            if (sortKey === key)
                sortAsc = !sortAsc;
            else {
                sortKey = key;
                sortAsc = true;
            }
            render();
        });
    });
    render();
})();
