/* =============================================================
   站点通用交互
   ============================================================= */
(function () {
  'use strict';

  /* ---------- 头部状态 ---------- */
  const header = document.getElementById('header');
  const progressBar = document.getElementById('progressBar');

  function onScroll() {
    const y = window.scrollY || document.documentElement.scrollTop;
    if (header) header.classList.toggle('is-stuck', y > 12);

    if (progressBar) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progressBar.style.width = (max > 0 ? (y / max) * 100 : 0) + '%';
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- 移动端菜单 ---------- */
  const menuBtn = document.getElementById('menuBtn');
  const drawer = document.getElementById('drawer');

  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', () => {
      const open = drawer.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.setAttribute('aria-label', open ? '关闭菜单' : '打开菜单');
    });
    drawer.querySelectorAll('a').forEach((a) =>
      a.addEventListener('click', () => {
        drawer.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      })
    );
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('open')) {
        drawer.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ---------- 滚动浮现 ---------- */
  const revealEls = document.querySelectorAll('.reveal');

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
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('in'));
  }

  /* ---------- 数字滚动 ---------- */
  const counters = document.querySelectorAll('[data-count]');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (counters.length && !reduce && 'IntersectionObserver' in window) {
    const cio = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = Number(el.dataset.count);
          const start = performance.now();
          const dur = 1100;
          const tick = (now) => {
            const p = Math.min(1, (now - start) / dur);
            const eased = 1 - Math.pow(1 - p, 3);
            el.textContent = String(Math.round(target * eased)).padStart(2, '0');
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
          cio.unobserve(el);
        });
      },
      { threshold: 0.6 }
    );
    counters.forEach((el) => cio.observe(el));
  }

  /* ---------- 首页作品列表 ---------- */
  const workList = document.getElementById('workList');
  if (!workList || typeof PF_PROJECTS === 'undefined') return;

  /* 非对称栅格：1 张通栏 → 7/5 → 5/7，同一行内卡片顶部天然对齐 */
  const rows = [
    { cls: 'w-12', items: [PF_PROJECTS[0]] },
    { cls: 'w-7 w-5', items: [PF_PROJECTS[1], PF_PROJECTS[2]] },
    { cls: 'w-5 w-7', items: [PF_PROJECTS[3], PF_PROJECTS[4]] }
  ];

  workList.innerHTML = rows
    .map((row) => {
      const cells = row.items
        .map((p, i) => {
          const cls = row.cls.split(' ')[i];
          const tags = p.tags.map((t) => `<li>${t}</li>`).join('');
          return `<article class="work ${cls} reveal" style="--d:${i * 0.08}s">
            <a class="work__plate" href="portfolio-full.html#case-${p.no}" aria-label="查看案例 ${p.zh}">
              <img src="${pageSrc(p.cover)}" alt="${p.zh} 封面页" width="900" height="318" loading="lazy" />
              <span class="work__no">${p.no}</span>
              <span class="work__go">查看案例 <span aria-hidden="true">↗</span></span>
            </a>
            <div class="work__meta">
              <div class="work__title"><h3>${p.zh}</h3><em>${p.en}</em></div>
              <p class="work__desc">${p.summary}</p>
              <ul class="tags work__tags">${tags}</ul>
            </div>
          </article>`;
        })
        .join('');
      return `<div class="work-row">${cells}</div>`;
    })
    .join('');

  /* 动态插入的卡片也要参与浮现 */
  const newReveals = workList.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const rio = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            rio.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.05 }
    );
    newReveals.forEach((el) => rio.observe(el));
  } else {
    newReveals.forEach((el) => el.classList.add('in'));
  }
})();
