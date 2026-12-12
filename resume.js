document.querySelector('#projects').innerHTML = PF_PROJECTS.slice(0, 3).map(project => {
  const page = String(project.cover).padStart(2, '0');
  const role = project.facts.find(([label]) => label === '职责')[1];
  return `<article class="project">
    <a href="portfolio-full.html#case-${project.no}">
      <img src="assets/portfolio/thumb/page-${page}.webp" alt="" loading="lazy">
      <div><h3>${project.zh}</h3><p>${project.summary}</p><p class="role">${role}</p></div>
    </a>
  </article>`;
}).join('');
