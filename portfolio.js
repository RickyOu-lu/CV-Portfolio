/* =============================================================
   完整作品集页：案例渲染 + 章节导航 + 大图预览
   ============================================================= */
(function () {
  'use strict';

  if (typeof PF_PROJECTS === 'undefined') return;

  /* ---------- 1. 渲染案例 ---------- */
  const casesWrap = document.getElementById('pf-cases');
  const chaptersInner = document.querySelector('.chapters__inner');

  function plate(n, tagText) {
    const p = projectOfPage(n);
    const tag = tagText || `PAGE ${pad2(n)}`;
    return `<button class="plate" data-index="${n}" aria-label="查看第 ${n} 页大图（${p ? p.zh : ''}）">
      <img src="${pageSrc(n)}" alt="作品集第 ${n} 页 · ${p ? p.zh : ''}" width="900" height="318" loading="lazy" />
      <span class="plate__tag">${tag}</span>
    </button>`;
  }

  if (casesWrap) {
    casesWrap.innerHTML = PF_PROJECTS.map(
      (p) => `<article class="case" id="case-${p.no}">
        <aside class="case__aside">
          <span class="case__no">${p.no}</span>
          <h2>${p.zh}<em>${p.en}</em></h2>
          <ul class="tags">${p.tags.map((t) => `<li>${t}</li>`).join('')}</ul>
          <ul class="case__facts">
            ${p.facts.map((f) => `<li class="case__fact"><span>${f[0]}</span><span>${f[1]}</span></li>`).join('')}
          </ul>
          <p class="case__summary">${p.summary}</p>
          <span class="case__count">PAGES ${pad2(p.pages[0])} — ${pad2(p.pages[1])} · 共 ${p.pages[1] - p.pages[0] + 1} 页</span>
        </aside>
        <div class="case__pages">
          ${Array.from({ length: p.pages[1] - p.pages[0] + 1 }, (_, i) => plate(p.pages[0] + i)).join('')}
        </div>
      </article>`
    ).join('');
  }

  if (chaptersInner) {
    chaptersInner.insertAdjacentHTML(
      'beforeend',
      PF_PROJECTS.map((p) => `<a href="#case-${p.no}" data-target="case-${p.no}"><b>${p.no}</b> ${p.short || p.zh}</a>`).join('')
    );
  }

  const shelves = document.getElementById('library-shelves');
  if (shelves) {
    const shelfTypes = ['个人项目', '实习项目'];
    shelves.innerHTML = shelfTypes.map((type) => {
      const projects = PF_PROJECTS.filter((project) =>
        project.facts.some(([label, value]) => label === '类型' && value === type)
      );

      return `<section class="library-shelf">
        <h2>${type}</h2>
        <ul class="library-books">
          ${projects.map((project) => `<li>
            <button type="button" class="library-book" data-book="${project.no}" aria-pressed="false">
              <span class="library-book__title">${project.short || project.zh}</span>
              <img src="${pageSrc(project.cover)}" alt="">
              <span class="library-book__topic">${project.tags[0]} · ${project.no}</span>
            </button>
          </li>`).join('')}
        </ul>
      </section>`;
    }).join('');

    const machine = shelves.closest('.library-machine');
    const keypad = document.getElementById('library-keypad');
    const display = document.getElementById('library-display');
    const emptyPickup = document.getElementById('library-pickup-empty');
    const pickup = document.getElementById('library-pickup-link');
    const pickupImage = document.getElementById('library-pickup-image');
    const pickupTitle = document.getElementById('library-pickup-title');
    keypad.innerHTML = PF_PROJECTS.map((project) =>
      `<button type="button" data-book="${project.no}" aria-pressed="false" aria-label="${project.zh}">${project.no}</button>`
    ).join('');

    let transfer;
    machine.addEventListener('click', async (event) => {
      const button = event.target.closest('[data-book]');
      if (!button) return;

      const project = PF_PROJECTS.find((item) => item.no === button.dataset.book);
      if (!project) return;

      machine.querySelectorAll('[data-book]').forEach((item) => {
        item.setAttribute('aria-pressed', String(item.dataset.book === project.no));
      });

      const name = project.short || project.zh;
      transfer?.cancel();
      pickup.hidden = true;
      emptyPickup.hidden = false;
      emptyPickup.textContent = '正在出书…';
      display.textContent = `${name} · 出书中`;

      const cover = shelves.querySelector(`[data-book="${project.no}"]`);
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && cover.animate) {
        const start = cover.getBoundingClientRect();
        const end = emptyPickup.parentElement.getBoundingClientRect();
        const flyingBook = cover.cloneNode(true);
        flyingBook.disabled = true;
        flyingBook.removeAttribute('data-book');
        flyingBook.setAttribute('aria-hidden', 'true');
        flyingBook.classList.add('library-book--transfer');
        Object.assign(flyingBook.style, {
          left: `${start.left}px`, top: `${start.top}px`,
          width: `${start.width}px`, height: `${start.height}px`,
        });
        document.body.append(flyingBook);
        const x = end.left + (end.width - start.width) / 2 - start.left;
        const y = end.top + (end.height - start.height) / 2 - start.top;
        const animation = flyingBook.animate([
          { transform: 'translate(0, 0) scale(1)', opacity: 1 },
          { transform: `translate(${x * .4}px, ${y * .57}px) scale(.85) rotate(-5deg)`, opacity: 1, offset: .55 },
          { transform: `translate(${x}px, ${y}px) scale(.38)`, opacity: 0 },
        ], { duration: 680, easing: 'cubic-bezier(.3,.1,.48,1)' });
        transfer = animation;
        try {
          await animation.finished;
        } catch {
          return;
        } finally {
          flyingBook.remove();
        }
      }

      display.textContent = `${name} · 可取阅`;
      pickupTitle.textContent = name;
      pickupImage.src = pageSrc(project.cover);
      pickup.href = `portfolio-full.html#case-${project.no}`;
      emptyPickup.hidden = true;
      pickup.hidden = false;
      transfer = undefined;
    });
  }

  /* ---------- 2. 滚动浮现 ---------- */
  const marks = document.querySelectorAll('.plate');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -4% 0px', threshold: 0.05 }
    );
    marks.forEach((el) => io.observe(el));
  } else {
    marks.forEach((el) => el.classList.add('in'));
  }

  /* ---------- 3. 章节高亮 ---------- */
  const chapterLinks = Array.from(document.querySelectorAll('.chapters a'));
  if (chapterLinks.length && 'IntersectionObserver' in window) {
    const sections = chapterLinks
      .map((a) => document.getElementById(a.dataset.target))
      .filter(Boolean);

    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          chapterLinks.forEach((a) => a.classList.toggle('active', a.dataset.target === entry.target.id));
        });
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    );
    sections.forEach((s) => spy.observe(s));
  }

  /* ---------- 4. 大图预览 ---------- */
  const lb = document.getElementById('lb');
  if (!lb) return;
  const lbImg = document.getElementById('lbImg');
  const lbTitle = document.getElementById('lbTitle');
  const lbSub = document.getElementById('lbSub');
  const lbCounter = document.getElementById('lbCounter');
  const lbRail = document.getElementById('lbRail');
  const lbPrev = document.getElementById('lbPrev');
  const lbNext = document.getElementById('lbNext');
  const lbClose = document.getElementById('lbClose');

  let index = 1;
  let lastFocus = null;

  if (lbRail) {
    lbRail.innerHTML = Array.from({ length: PF_TOTAL }, (_, i) => {
      const n = i + 1;
      return `<button data-index="${n}" aria-label="跳到第 ${n} 页"><img src="${pageSrc(n)}" alt="" loading="lazy" width="900" height="318" /></button>`;
    }).join('');
  }

  function show(n) {
    index = Math.min(PF_TOTAL, Math.max(1, n));
    const p = projectOfPage(index);
    lbImg.src = pageSrc(index, 'full');
    lbImg.alt = `作品集第 ${index} 页${p ? ' · ' + p.zh : ''}`;
    lbTitle.textContent = p ? p.zh : '—';
    lbSub.textContent = p ? `${p.no} · ${p.en}` : '';
    lbCounter.textContent = `${pad2(index)} / ${pad2(PF_TOTAL)}`;
    lbPrev.disabled = index === 1;
    lbNext.disabled = index === PF_TOTAL;
    lbRail.querySelectorAll('button').forEach((b) => {
      const on = Number(b.dataset.index) === index;
      b.classList.toggle('active', on);
      if (on) b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
    });
  }

  function open(n) {
    lastFocus = document.activeElement;
    show(n);
    lb.classList.add('open');
    lb.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    lbClose.focus();
  }

  function close() {
    lb.classList.remove('open');
    lb.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('.plate');
    if (trigger && !lb.contains(trigger)) open(Number(trigger.dataset.index));
  });

  lbRail.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (b) show(Number(b.dataset.index));
  });
  lbPrev.addEventListener('click', () => show(index - 1));
  lbNext.addEventListener('click', () => show(index + 1));
  lbClose.addEventListener('click', close);
  lb.addEventListener('click', (e) => {
    if (e.target === lb || e.target.classList.contains('lb__stage')) close();
  });

  document.addEventListener('keydown', (e) => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(index - 1);
    if (e.key === 'ArrowRight') show(index + 1);
    if (e.key === 'Tab') {
      const focusables = lb.querySelectorAll('button:not([disabled])');
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  /* 移动端横滑切换 */
  let touchX = 0;
  lb.querySelector('.lb__stage').addEventListener('touchstart', (e) => (touchX = e.touches[0].clientX), { passive: true });
  lb.querySelector('.lb__stage').addEventListener(
    'touchend',
    (e) => {
      const dx = e.changedTouches[0].clientX - touchX;
      if (Math.abs(dx) > 55) show(index + (dx < 0 ? 1 : -1));
    },
    { passive: true }
  );

  /* 深链接：portfolio-full.html#case-03 */
  if (location.hash && /^#case-/.test(location.hash)) {
    const el = document.querySelector(location.hash);
    if (el) requestAnimationFrame(() => el.scrollIntoView({ block: 'start' }));
  }
})();
