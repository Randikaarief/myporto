/**
 * RNDY PORTFOLIO — Shared UI Interactions, Auto Project Loader & Renderer
 */

(function () {
  // 1. Mobile menu toggle
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuIcon = document.getElementById('menu-icon');

  if (menuToggle && mobileMenu && menuIcon) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('open');
      menuIcon.textContent = isOpen ? 'close' : 'menu';
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });
  }

  // 2. Scroll reveal observer
  window.observeReveals = function () {
    const revealEls = document.querySelectorAll('.reveal:not(.visible)');
    if (revealEls.length === 0) return;

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.05, rootMargin: '0px 0px -20px 0px' }
      );
      revealEls.forEach((el) => observer.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add('visible'));
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', window.observeReveals);
  } else {
    window.observeReveals();
  }

  // 3. Native <dialog> Case Study Modal controller
  const dialog = document.getElementById('project-dialog');
  const dialogClose = document.getElementById('dialog-close');

  window.openProjectDialog = function (index) {
    if (!dialog || typeof myProjects === 'undefined' || !myProjects[index]) return;
    const p = myProjects[index];
    const num = String(index + 1).padStart(2, '0');

    document.getElementById('dlg-index').textContent = `${num} / ${p.category || 'PROJECT'}`;
    document.getElementById('dlg-title').textContent = p.title || 'Untitled Project';
    document.getElementById('dlg-year').textContent = p.year || '2026';
    document.getElementById('dlg-role').textContent = p.role || 'Design & Development';

    const imgEl = document.getElementById('dlg-img');
    imgEl.src = p.image || 'kasir.png';
    imgEl.alt = p.title || 'Preview proyek';

    document.getElementById('dlg-desc').textContent = p.description || '';

    const stackEl = document.getElementById('dlg-stack');
    stackEl.innerHTML = (p.techStack || [])
      .map(
        (tech) =>
          `<span class="skill-chip px-2.5 py-1 rounded text-[11px] font-mono-label">${tech}</span>`
      )
      .join('');

    const highlightsEl = document.getElementById('dlg-highlights');
    highlightsEl.innerHTML = (p.highlights || [])
      .map(
        (item) =>
          `<li class="flex items-start gap-2 text-sm text-neutral-300"><span class="text-red-500 mt-0.5">✦</span><span>${item}</span></li>`
      )
      .join('');

    const linkEl = document.getElementById('dlg-link');
    if (p.link && p.link !== '#') {
      linkEl.href = p.link;
      linkEl.classList.remove('hidden');
    } else {
      linkEl.classList.add('hidden');
    }

    if (typeof dialog.showModal === 'function') {
      dialog.showModal();
    }
  };

  if (dialog && dialogClose) {
    dialogClose.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) dialog.close();
    });
  }

  // 4. Interactive Hero Parallax & Cursor Spotlight (desktop fine pointer only)
  const heroStage = document.getElementById('hero-stage');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches;

  if (heroStage && finePointer && !prefersReduced) {
    let rafId = null;
    heroStage.addEventListener('pointermove', (e) => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        const rect = heroStage.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width;
        const ny = (e.clientY - rect.top) / rect.height;
        heroStage.style.setProperty('--px', ((nx - 0.5) * 2).toFixed(3));
        heroStage.style.setProperty('--py', ((ny - 0.5) * 2).toFixed(3));
        heroStage.style.setProperty('--spot-x', `${(nx * 100).toFixed(1)}%`);
        heroStage.style.setProperty('--spot-y', `${(ny * 100).toFixed(1)}%`);
        rafId = null;
      });
    });

    heroStage.addEventListener('pointerleave', () => {
      heroStage.style.setProperty('--px', '0');
      heroStage.style.setProperty('--py', '0');
      heroStage.style.setProperty('--spot-x', '52%');
      heroStage.style.setProperty('--spot-y', '42%');
    });
  }

  // 5. Centralized Auto Project Loader & Renderer
  function buildProjectCard(proj, idx, options = {}) {
    const num = String(idx + 1).padStart(2, '0');
    const colSpanClass = options.featuredWide ? 'md:col-span-2' : '';
    const aspectClass = options.featuredWide ? 'aspect-[16/9]' : 'aspect-[16/10]';
    const hasLiveLink = proj.link && proj.link !== '#';
    const safeImg = proj.image || 'kasir.png';

    return `
      <article class="${colSpanClass} editorial-card rounded-sm overflow-hidden flex flex-col justify-between group anim-enter">
        <div>
          <button type="button" onclick="openProjectDialog(${idx})"
            class="img-sheen w-full text-left block relative ${aspectClass} bg-[#0a0a0a] overflow-hidden border-b border-white/10 cursor-pointer">
            <img src="${safeImg}" alt="${proj.title || 'Project'}" loading="lazy"
              onerror="this.onerror=null;this.src='kasir.png';"
              class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            <span class="absolute top-3 left-3 bg-[#080808]/85 backdrop-blur-sm border border-white/15 px-2.5 py-1 rounded-sm font-mono-label text-[10px] text-neutral-200">
              ${options.featuredWide ? `FEATURED · ${proj.year || '2026'}` : proj.year || '2026'}
            </span>
          </button>
          <div class="p-5 sm:p-6">
            <div class="flex items-center gap-3">
              <span class="font-display text-3xl text-red-500 leading-none shrink-0">${num}</span>
              <div class="min-w-0">
                <h3 class="font-display text-2xl text-white uppercase tracking-tight truncate group-hover:text-red-400 transition-colors">
                  ${proj.title || 'UNTITLED'}
                </h3>
                <p class="font-mono-label text-[10px] text-neutral-400 truncate">${proj.category || 'PROJECT'}</p>
              </div>
            </div>
            <p class="text-xs sm:text-sm text-neutral-300 mt-3 leading-relaxed line-clamp-2">
              ${proj.description || ''}
            </p>
          </div>
        </div>
        <div class="px-5 sm:px-6 pb-5 pt-3 border-t border-white/10 flex items-center justify-between gap-3">
          <button type="button" onclick="openProjectDialog(${idx})"
            class="font-mono-label text-[11px] text-neutral-300 hover:text-white transition-colors cursor-pointer">
            Detail Case Study
          </button>
          ${
            hasLiveLink
              ? `<a href="${proj.link}" target="_blank" rel="noopener noreferrer"
                  class="inline-flex items-center gap-1.5 font-mono-label text-[11px] text-red-500 hover:text-red-400 font-bold">
                  Live <span class="material-symbols-outlined text-[15px]">arrow_forward</span>
                </a>`
              : `<span class="font-mono-label text-[10px] text-neutral-500">PREVIEW ONLY</span>`
          }
        </div>
      </article>
    `;
  }

  function renderHomeProjects(allProjects) {
    const container = document.getElementById('featured-projects-container');
    if (!container) return;

    const countLabel = document.getElementById('projects-count-label');
    if (countLabel && allProjects.length > 0) {
      countLabel.textContent = `VIEW ALL PROJECTS (${allProjects.length})`;
    }

    const projects = allProjects.slice(0, 3);

    if (projects.length === 0) {
      container.className = 'grid grid-cols-1';
      container.innerHTML = `
        <div class="editorial-card rounded-sm p-10 text-center">
          <span class="font-mono-label text-xs text-red-500">IN PROGRESS</span>
          <h3 class="font-display text-3xl text-white mt-2">COMING SOON</h3>
          <p class="text-sm text-neutral-400 mt-2">Tambahkan data proyek di file data/projects.js.</p>
        </div>
      `;
      return;
    }

    container.className = 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7';

    if (projects.length === 1) {
      container.innerHTML =
        buildProjectCard(projects[0], 0, { featuredWide: true }) +
        `
          <div class="flex flex-col gap-6">
            <div class="editorial-card rounded-sm p-6 flex-1 flex flex-col justify-between bg-editorial-grid">
              <div>
                <span class="font-display text-3xl text-red-500/80 leading-none">02</span>
                <h3 class="font-display text-2xl text-white uppercase mt-3">NEXT EXPLORATION</h3>
                <p class="text-xs text-neutral-400 mt-2 leading-relaxed">
                  Eksplorasi proyek baru akan otomatis muncul di sini saat ditambahkan ke data/projects.js.
                </p>
              </div>
              <a href="projects.html" class="inline-flex items-center gap-2 font-mono-label text-[11px] text-red-500 hover:text-red-400 mt-5">
                GALERI PROYEK <span class="material-symbols-outlined text-[15px]">arrow_forward</span>
              </a>
            </div>
            <div class="quote-crimson-card rounded-sm p-6 flex-1 flex flex-col justify-between">
              <div>
                <span class="font-display text-3xl text-red-400 leading-none">03</span>
                <h3 class="font-display text-2xl text-white uppercase mt-3">YOUR PROJECT HERE</h3>
                <p class="text-xs text-neutral-200/85 mt-2 leading-relaxed">
                  Butuh landing page, aplikasi kasir, atau desain ulang antarmuka? Mari wujudkan bersama.
                </p>
              </div>
              <a href="contact.html" class="inline-flex items-center gap-2 font-mono-label text-[11px] text-white hover:text-red-300 mt-5">
                DISKUSIKAN PROYEK <span class="material-symbols-outlined text-[15px]">arrow_forward</span>
              </a>
            </div>
          </div>
        `;
      return;
    }

    if (projects.length === 2) {
      container.innerHTML =
        projects.map((proj, idx) => buildProjectCard(proj, idx)).join('') +
        `
          <div class="quote-crimson-card rounded-sm p-6 flex flex-col justify-between">
            <div>
              <span class="font-display text-3xl text-red-400 leading-none">03</span>
              <h3 class="font-display text-2xl text-white uppercase mt-3">YOUR PROJECT HERE</h3>
              <p class="text-xs sm:text-sm text-neutral-200/85 mt-2 leading-relaxed">
                Butuh landing page, aplikasi kasir, atau desain ulang antarmuka? Mari wujudkan bersama.
              </p>
            </div>
            <a href="contact.html" class="inline-flex items-center gap-2 font-mono-label text-[11px] text-white hover:text-red-300 mt-5">
              DISKUSIKAN PROYEK <span class="material-symbols-outlined text-[15px]">arrow_forward</span>
            </a>
          </div>
        `;
      return;
    }

    // 3 or more projects: display top 3 uniformly
    container.innerHTML = projects.map((proj, idx) => buildProjectCard(proj, idx)).join('');
  }

  function renderArchiveProjects(allProjects) {
    const container = document.getElementById('projects-container');
    if (!container) return;

    const filtersWrap = document.getElementById('project-filters');

    function drawList(activeCategory) {
      const indexed = allProjects.map((proj, originalIdx) => ({ proj, originalIdx }));
      const filtered =
        activeCategory === 'ALL'
          ? indexed
          : indexed.filter((item) => (item.proj.category || 'OTHER') === activeCategory);

      if (filtered.length === 0) {
        container.className = 'grid grid-cols-1';
        container.innerHTML = `
          <div class="editorial-card rounded-sm p-12 text-center">
            <span class="font-mono-label text-xs text-red-500">DALAM PENGERJAAN</span>
            <h2 class="font-display text-4xl text-white mt-2">COMING SOON</h2>
            <p class="text-sm text-neutral-400 mt-2">Belum ada proyek pada kategori ini di data/projects.js.</p>
          </div>
        `;
        return;
      }

      if (filtered.length === 1) {
        container.className = 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7';
        container.innerHTML =
          buildProjectCard(filtered[0].proj, filtered[0].originalIdx, { featuredWide: true }) +
          `
            <div class="editorial-card rounded-sm p-6 flex flex-col justify-between bg-editorial-grid anim-enter">
              <div>
                <span class="font-display text-3xl text-red-500/80 leading-none">02</span>
                <h2 class="font-display text-2xl text-white uppercase mt-3">MORE COMING SOON</h2>
                <p class="text-sm text-neutral-400 mt-3 leading-relaxed">
                  Setiap proyek baru yang ditambahkan ke data/projects.js akan otomatis muncul di galeri ini.
                </p>
              </div>
              <a href="contact.html" class="inline-flex items-center gap-2 font-mono-label text-[11px] text-red-500 hover:text-red-400 mt-6">
                KOLABORASI PROYEK <span class="material-symbols-outlined text-[15px]">arrow_forward</span>
              </a>
            </div>
          `;
        return;
      }

      container.className =
        filtered.length === 2
          ? 'grid grid-cols-1 md:grid-cols-2 gap-7'
          : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7';

      container.innerHTML = filtered
        .map((item) => buildProjectCard(item.proj, item.originalIdx))
        .join('');
    }

    // Auto-generate category filter pills when 2+ projects exist
    if (filtersWrap && allProjects.length >= 2) {
      const categories = ['ALL', ...new Set(allProjects.map((p) => p.category || 'OTHER'))];
      let current = 'ALL';

      function drawFilters() {
        filtersWrap.innerHTML = categories
          .map((cat) => {
            const count =
              cat === 'ALL'
                ? allProjects.length
                : allProjects.filter((p) => (p.category || 'OTHER') === cat).length;
            const active = cat === current;
            return `
              <button type="button" data-cat="${cat}"
                class="filter-pill font-mono-label text-[11px] px-3.5 py-2 rounded-sm border transition-colors cursor-pointer ${
                  active
                    ? 'bg-red-600 border-red-500 text-white font-bold'
                    : 'bg-[#101010] border-white/15 text-neutral-300 hover:border-red-500/60 hover:text-white'
                }">
                ${cat} (${count})
              </button>
            `;
          })
          .join('');

        filtersWrap.querySelectorAll('.filter-pill').forEach((btn) => {
          btn.addEventListener('click', () => {
            current = btn.dataset.cat;
            drawFilters();
            drawList(current);
          });
        });
      }

      drawFilters();
    }

    drawList('ALL');
  }

  function initStudioSlideshow(allProjects) {
    const track = document.getElementById('studio-slides-track');
    const dotsWrap = document.getElementById('studio-dots');
    const counterEl = document.getElementById('studio-counter');
    const stage = document.getElementById('studio-slideshow');
    const prevBtn = document.getElementById('studio-prev');
    const nextBtn = document.getElementById('studio-next');

    if (!track || allProjects.length === 0) return;

    let current = 0;
    let timer = null;

    track.innerHTML = allProjects
      .map((proj, idx) => {
        const num = String(idx + 1).padStart(2, '0');
        const safeImg = proj.image || 'kasir.png';
        return `
          <button type="button" onclick="openProjectDialog(${idx})"
            data-slide="${idx}"
            aria-label="Lihat detail ${proj.title || 'Project'}"
            class="studio-slide absolute inset-0 w-full h-full text-left cursor-pointer transition-all duration-700 ${
              idx === 0 ? 'opacity-100 scale-100 z-10' : 'opacity-0 scale-105 z-0 pointer-events-none'
            }">
            <img src="${safeImg}" alt="${proj.title || 'Project'}" loading="lazy"
              onerror="this.onerror=null;this.src='kasir.png';"
              class="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700" />
            <div class="absolute inset-0 bg-gradient-to-tr from-[#080808] via-[#080808]/65 to-transparent flex flex-col justify-end p-4">
              <span class="font-mono-label text-[10px] text-red-500">PROJECT ${num} · ${proj.category || 'BUILD'}</span>
              <p class="font-display text-xl sm:text-2xl text-white uppercase leading-tight mt-0.5 line-clamp-1">
                ${proj.title || 'WE BUILD DIGITAL EXPERIENCES'}
              </p>
            </div>
          </button>
        `;
      })
      .join('');

    const slides = track.querySelectorAll('.studio-slide');

    function updateDots() {
      if (!dotsWrap) return;
      dotsWrap.innerHTML = allProjects
        .map(
          (_, idx) => `
          <button type="button" data-dot="${idx}" aria-label="Slide proyek ${idx + 1}"
            class="h-1.5 rounded-full transition-all cursor-pointer ${
              idx === current ? 'w-5 bg-red-500' : 'w-1.5 bg-neutral-600 hover:bg-neutral-400'
            }"></button>
        `
        )
        .join('');

      dotsWrap.querySelectorAll('[data-dot]').forEach((dot) => {
        dot.addEventListener('click', () => {
          goTo(Number(dot.dataset.dot));
          restartAuto();
        });
      });
    }

    function goTo(nextIdx) {
      current = (nextIdx + allProjects.length) % allProjects.length;
      slides.forEach((slide, idx) => {
        if (idx === current) {
          slide.classList.remove('opacity-0', 'scale-105', 'z-0', 'pointer-events-none');
          slide.classList.add('opacity-100', 'scale-100', 'z-10');
        } else {
          slide.classList.remove('opacity-100', 'scale-100', 'z-10');
          slide.classList.add('opacity-0', 'scale-105', 'z-0', 'pointer-events-none');
        }
      });
      if (counterEl) {
        const cur = String(current + 1).padStart(2, '0');
        const tot = String(allProjects.length).padStart(2, '0');
        counterEl.textContent = `${cur}/${tot}`;
      }
      updateDots();
    }

    function startAuto() {
      if (prefersReduced || allProjects.length <= 1 || timer) return;
      timer = setInterval(() => goTo(current + 1), 3600);
    }

    function stopAuto() {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    }

    function restartAuto() {
      stopAuto();
      startAuto();
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        goTo(current - 1);
        restartAuto();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        goTo(current + 1);
        restartAuto();
      });
    }

    if (stage) {
      stage.addEventListener('pointerenter', stopAuto);
      stage.addEventListener('pointerleave', startAuto);
      stage.addEventListener('focusin', stopAuto);
      stage.addEventListener('focusout', startAuto);
    }

    goTo(0);
    startAuto();
  }

  // Automatically load data/projects.js with cache-busting so edits show immediately on normal refresh
  const needsProjects =
    document.getElementById('featured-projects-container') ||
    document.getElementById('projects-container') ||
    document.getElementById('studio-slides-track');

  if (needsProjects) {
    const dataScript = document.createElement('script');
    dataScript.src = `data/projects.js?t=${Date.now()}`;
    dataScript.onload = () => {
      const list = typeof myProjects !== 'undefined' && Array.isArray(myProjects) ? myProjects : [];
      renderHomeProjects(list);
      renderArchiveProjects(list);
      initStudioSlideshow(list);
    };
    dataScript.onerror = () => {
      renderHomeProjects([]);
      renderArchiveProjects([]);
    };
    document.body.appendChild(dataScript);
  }
})();
