/* =============================================================
   首页脚本
   -------------------------------------------------------------
   作品数据统一来自 data.js 的 PF_PROJECTS，这里只补充
   「分类」与「卡片角标文案」，改作品请改 data.js。
   ============================================================= */

const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.desktop-nav');
const projectGrid = document.querySelector('#project-grid');
const projectForm = document.querySelector('#project-form');
const filters = document.querySelectorAll('.filter');

menuToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', open);
});

document.querySelectorAll('.desktop-nav a').forEach((link) => {
  link.addEventListener('click', () => nav.classList.remove('open'));
});

/* 每个项目归到哪一类（对应筛选按钮），以及卡片左上角的角标 */
const GROUP = {
  '01': { group: 'hmi', label: 'HMI / PERSONAL' },
  '02': { group: 'culture', label: 'CULTURE / PERSONAL' },
  '03': { group: 'culture', label: 'CULTURAL PRODUCT / PERSONAL' },
  '04': { group: 'hmi', label: 'HMI / INTERNSHIP · 2022.01' },
  '05': { group: 'hmi', label: 'HMI / INTERNSHIP · 2022.07–08' }
};

const defaultProjects = PF_PROJECTS.map((p) => ({
  id: `case-${p.no}`,
  category: GROUP[p.no].group,
  label: GROUP[p.no].label,
  title: p.zh,
  description: p.tags.join(' / '),
  cover: p.cover,
  href: `portfolio.html#case-${p.no}`
}));

const STORE_KEY = 'ruiqi-home-projects';
const savedProjects = JSON.parse(localStorage.getItem(STORE_KEY) || 'null');
let projects = Array.isArray(savedProjects) ? savedProjects : defaultProjects;

function projectMarkup(project, index) {
  const wideClass = index === 0 ? ' wide' : '';
  const cover = project.cover ? pageSrc(project.cover) : pageSrc(PF_COVER_PAGE);
  const href = project.href || '#work';
  return `<article class="project-card${wideClass}" id="project-${project.id}" data-category="${project.category}">
      <a href="${href}" class="project-image project-image--photo">
        <span class="image-label">${project.label}</span>
        <span class="project-arrow">↗</span>
        <img src="${cover}" alt="${project.title} 封面页" loading="lazy" />
      </a>
      <div class="project-meta"><h3>${project.title}</h3><p>${project.description}</p></div>
    </article>`;
}

function renderProjects(category = 'all') {
  const visible = projects.filter((p) => category === 'all' || p.category === category);
  projectGrid.innerHTML = visible.map((p) => projectMarkup(p, projects.indexOf(p))).join('');
}

function saveProjects() {
  localStorage.setItem(STORE_KEY, JSON.stringify(projects));
}

filters.forEach((filter) => {
  filter.addEventListener('click', () => {
    filters.forEach((item) => item.classList.remove('active'));
    filter.classList.add('active');
    renderProjects(filter.dataset.filter);
  });
});

projectForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const formData = new FormData(projectForm);
  const title = formData.get('title').trim();
  projects.push({
    id: `${Date.now()}-${title}`,
    category: formData.get('category'),
    label: formData.get('label').trim(),
    title,
    description: formData.get('description').trim(),
    cover: null,
    href: '#work'
  });
  saveProjects();
  renderProjects(document.querySelector('.filter.active').dataset.filter);
  projectForm.reset();
  document.querySelector('.project-editor').removeAttribute('open');
});

renderProjects();
