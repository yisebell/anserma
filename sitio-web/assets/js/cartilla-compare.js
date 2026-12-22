/* ==========================================================================
   ANSERMA HISTÓRICA — Comparador Interactivo: Dibujo Original vs. Versión Moderna
   Homenaje visual a las ilustraciones de las 5 Cartillas (2001–2003)
   ========================================================================== */

(function () {
  function initCartillaComparators() {
    const containers = document.querySelectorAll('[data-cartilla-gallery]');
    if (!containers.length || !window.CARTILLA_GALLERIES) return;

    containers.forEach((container) => {
      const key = container.getAttribute('data-cartilla-gallery');
      const gallery = window.CARTILLA_GALLERIES[key];
      if (!gallery || !gallery.items || !gallery.items.length) return;

      let activeIdx = 0;
      let viewMode = 'slider'; // 'slider' | 'original' | 'modern' | 'side'
      let sliderPos = 50;

      function render() {
        const item = gallery.items[activeIdx];
        const hasMultiple = gallery.items.length > 1;

        container.innerHTML = `
          <div class="rounded-3xl bg-pergamino-50 border-2 border-oro-300/80 p-5 sm:p-8 shadow-editorial space-y-5">
            <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div class="space-y-1.5">
                <div class="flex flex-wrap items-center gap-2">
                  <span class="badge-cartilla">Ilustraciones de ${gallery.cartillaLabel}</span>
                  <span class="badge-complemento">Original ↔ Recreación Moderna</span>
                </div>
                <h2 class="font-serif text-2xl sm:text-3xl font-bold text-tinta-900">${gallery.heading}</h2>
                <p class="text-xs sm:text-sm text-tinta-600 max-w-2xl">${gallery.subtitle}</p>
              </div>
              <div class="flex flex-wrap gap-1.5 shrink-0" role="tablist" aria-label="Modo de visualización">
                <button type="button" data-cmode="slider" class="cmode-btn ${viewMode === 'slider' ? 'active' : ''} px-3 py-1.5 rounded-xl text-xs font-bold border border-pergamino-300 transition-colors">↔ Deslizar</button>
                <button type="button" data-cmode="original" class="cmode-btn ${viewMode === 'original' ? 'active' : ''} px-3 py-1.5 rounded-xl text-xs font-bold border border-pergamino-300 transition-colors">✏️ Original</button>
                <button type="button" data-cmode="modern" class="cmode-btn ${viewMode === 'modern' ? 'active' : ''} px-3 py-1.5 rounded-xl text-xs font-bold border border-pergamino-300 transition-colors">✨ Moderna</button>
                <button type="button" data-cmode="side" class="cmode-btn ${viewMode === 'side' ? 'active' : ''} px-3 py-1.5 rounded-xl text-xs font-bold border border-pergamino-300 transition-colors">◫ Lado a Lado</button>
              </div>
            </div>

            ${hasMultiple ? `
              <div class="flex flex-wrap gap-2">
                ${gallery.items.map((it, i) => `
                  <button type="button" data-citem="${i}" class="citem-pill ${i === activeIdx ? 'active' : ''} inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors">
                    <span class="font-mono text-[10px] opacity-75">0${i + 1}</span>
                    <span>${it.shortTitle || it.title}</span>
                  </button>
                `).join('')}
              </div>
            ` : ''}

            <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div class="lg:col-span-8">
                ${renderStage(item)}
              </div>
              <div class="lg:col-span-4 space-y-4">
                <div class="p-5 rounded-2xl bg-pergamino-100 border border-pergamino-300 space-y-3">
                  <div class="flex items-center justify-between gap-2">
                    <span class="font-mono text-[10.5px] font-bold uppercase tracking-wider text-oro-800">${item.sourceRef}</span>
                    <span class="font-mono text-[10px] text-tinta-500">Lámina ${activeIdx + 1}/${gallery.items.length}</span>
                  </div>
                  <h3 class="font-serif text-xl font-bold text-tinta-900 leading-snug">${item.title}</h3>
                  <p class="text-xs sm:text-sm text-tinta-700 leading-relaxed">${item.caption}</p>
                  ${item.details ? `
                    <div class="pt-3 border-t border-pergamino-200 space-y-1.5">
                      <div class="font-mono text-[10px] font-bold uppercase text-cafetal-800">Detalles para observar</div>
                      <ul class="space-y-1 text-xs text-tinta-700">
                        ${item.details.map((d) => `<li class="flex items-start gap-1.5"><span class="text-oro-600 font-bold">•</span><span>${d}</span></li>`).join('')}
                      </ul>
                    </div>
                  ` : ''}
                  <div class="pt-3 border-t border-pergamino-200 flex flex-wrap gap-2">
                    <button type="button" data-open-lb="orig" class="px-3 py-1.5 rounded-xl bg-pergamino-50 hover:bg-oro-100 text-tinta-900 border border-pergamino-300 text-[11px] font-bold transition-colors">🔍 Ampliar Original</button>
                    <button type="button" data-open-lb="mod" class="px-3 py-1.5 rounded-xl bg-cafetal-700 hover:bg-cafetal-800 text-pergamino-50 text-[11px] font-bold transition-colors">🔍 Ampliar Moderna</button>
                  </div>
                </div>
                <p class="text-[11px] text-tinta-500 leading-relaxed px-1">
                  <strong>Nota editorial:</strong> El dibujo original proviene directamente de las Cartillas de la Cátedra de Historia de Anserma (Lic. Luis Gabriel Montoya Montoya, 2001–2003); la versión moderna es una recreación ilustrativa aproximada pensada para enriquecer el estudio visual.
                </p>
              </div>
            </div>
          </div>
        `;

        wireEvents(item);
      }

      function renderStage(item) {
        if (viewMode === 'original') {
          return `
            <div class="compare-frame rounded-2xl overflow-hidden border-2 border-pergamino-300 bg-white relative">
              <span class="compare-tag compare-tag-orig">✏️ Original · ${item.sourceRef}</span>
              <img src="${item.original}" alt="Dibujo original: ${item.title}" class="w-full h-[340px] sm:h-[430px] object-contain bg-[#FDFBF6] p-3">
            </div>
          `;
        }
        if (viewMode === 'modern') {
          return `
            <div class="compare-frame rounded-2xl overflow-hidden border-2 border-oro-400/70 bg-tinta-900 relative">
              <span class="compare-tag compare-tag-mod">✨ Recreación Moderna</span>
              <img src="${item.modern}" alt="Recreación moderna: ${item.title}" class="w-full h-[340px] sm:h-[430px] object-contain bg-[#1A130E]">
            </div>
          `;
        }
        if (viewMode === 'side') {
          return `
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div class="compare-frame rounded-2xl overflow-hidden border border-pergamino-300 bg-[#FDFBF6] relative">
                <span class="compare-tag compare-tag-orig">✏️ Original</span>
                <img src="${item.original}" alt="Dibujo original: ${item.title}" class="w-full h-[270px] sm:h-[340px] object-contain p-2.5">
              </div>
              <div class="compare-frame rounded-2xl overflow-hidden border border-oro-400/70 bg-[#1A130E] relative">
                <span class="compare-tag compare-tag-mod">✨ Moderna</span>
                <img src="${item.modern}" alt="Recreación moderna: ${item.title}" class="w-full h-[270px] sm:h-[340px] object-contain">
              </div>
            </div>
          `;
        }

        // Modo 'slider' (cortina deslizable interactiva)
        return `
          <div class="compare-slider-box rounded-2xl overflow-hidden border-2 border-oro-400/70 shadow-card relative select-none" data-compare-box>
            <!-- Capa base: Recreación Moderna (derecha) -->
            <img src="${item.modern}" alt="Recreación moderna: ${item.title}" class="compare-img-base w-full h-[340px] sm:h-[440px] object-contain bg-[#1C140F] block pointer-events-none" draggable="false">
            <!-- Capa superior recortada: Dibujo Original (izquierda) -->
            <div class="compare-overlay-orig" data-compare-clip style="clip-path: inset(0 ${100 - sliderPos}% 0 0);">
              <img src="${item.original}" alt="Dibujo original: ${item.title}" class="w-full h-[340px] sm:h-[440px] object-contain bg-[#FDFBF6] p-3 block pointer-events-none" draggable="false">
            </div>
            <!-- Etiquetas de esquina -->
            <span class="compare-tag compare-tag-orig">✏️ Original (${item.shortRef || 'Cartilla'})</span>
            <span class="compare-tag compare-tag-mod compare-tag-right">✨ Versión Moderna</span>
            <!-- Línea y perilla de arrastre -->
            <div class="compare-divider" data-compare-divider style="left: ${sliderPos}%;">
              <div class="compare-knob" aria-hidden="true">&#8596;</div>
            </div>
            <!-- Input range accesible encima para arrastre suave en ratón, táctil y teclado -->
            <input type="range" min="0" max="100" value="${sliderPos}" aria-label="Deslizar entre dibujo original y recreación moderna" class="compare-range-input" data-compare-range>
          </div>
          <div class="flex items-center justify-between text-[11px] font-mono text-tinta-500 mt-2 px-1">
            <span>&larr; Arrastra para ver más del dibujo original</span>
            <span>Versión moderna &rarr;</span>
          </div>
        `;
      }

      function wireEvents(item) {
        container.querySelectorAll('[data-cmode]').forEach((btn) => {
          btn.addEventListener('click', () => {
            viewMode = btn.getAttribute('data-cmode');
            render();
          });
        });

        container.querySelectorAll('[data-citem]').forEach((btn) => {
          btn.addEventListener('click', () => {
            activeIdx = parseInt(btn.getAttribute('data-citem'), 10);
            sliderPos = 50;
            render();
          });
        });

        const range = container.querySelector('[data-compare-range]');
        const clip = container.querySelector('[data-compare-clip]');
        const divider = container.querySelector('[data-compare-divider]');
        if (range && clip && divider) {
          range.addEventListener('input', () => {
            sliderPos = parseInt(range.value, 10);
            clip.style.clipPath = `inset(0 ${100 - sliderPos}% 0 0)`;
            divider.style.left = `${sliderPos}%`;
          });
        }

        const btnLbOrig = container.querySelector('[data-open-lb="orig"]');
        const btnLbMod = container.querySelector('[data-open-lb="mod"]');
        const showInLightbox = (src, title, caption) => {
          if (typeof window.openLightbox === 'function') {
            window.openLightbox(src, title, caption);
            return;
          }
          const lb = document.getElementById('image-lightbox');
          const lbImg = document.getElementById('lightbox-img');
          const lbTitle = document.getElementById('lightbox-title');
          const lbCap = document.getElementById('lightbox-caption');
          if (lb && lbImg) {
            lbImg.src = src;
            lbImg.alt = title;
            if (lbTitle) lbTitle.textContent = title;
            if (lbCap) lbCap.textContent = caption;
            lb.classList.remove('hidden');
          }
        };
        if (btnLbOrig) {
          btnLbOrig.addEventListener('click', () => {
            showInLightbox(item.original, `${item.title} — Dibujo Original (${item.sourceRef})`, item.caption);
          });
        }
        if (btnLbMod) {
          btnLbMod.addEventListener('click', () => {
            showInLightbox(item.modern, `${item.title} — Recreación Moderna`, item.caption);
          });
        }
      }

      render();
    });
  }

  document.addEventListener('DOMContentLoaded', initCartillaComparators);
})();
