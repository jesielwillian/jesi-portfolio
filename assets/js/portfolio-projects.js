/* Carrega os projetos publicados diretamente do Supabase. */
(() => {
  const cfg = window.SUPABASE_CONFIG || {};
  const grid = document.getElementById('projectsGrid');
  if (!grid || !window.supabase || !cfg.url || !cfg.anonKey) return;
  const client = window.supabase.createClient(cfg.url, cfg.anonKey);
  const esc = (v) => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const categoryNames = {institutional:'INSTITUCIONAL',web:'INSTITUCIONAL',landing:'LANDING PAGE',system:'SISTEMA WEB',wordpress:'INSTITUCIONAL',ecommerce:'E-COMMERCE',other:'INSTITUCIONAL'};
  const normalizeCategory = (category) => ({web:'institutional',wordpress:'institutional',other:'institutional'}[category] || category || 'institutional');
  const render = (rows) => {
    grid.innerHTML = rows.length ? rows.map(p => {
      const tech = Array.isArray(p.technologies) ? p.technologies : [];
      const kickerBase = p.kicker || (categoryNames[p.category] || 'PROJETO');
      const yearText = p.project_year ? String(p.project_year) : '';
      const kicker = yearText && !String(kickerBase).includes(yearText)
        ? `${kickerBase} · ${yearText}`
        : kickerBase;
      return `<article class="project reveal" data-category="${esc(normalizeCategory(p.category))}">
        <div class="p3 project-image"><img loading="lazy" src="${esc(p.image_url || 'assets/images/profile.webp')}" alt="${esc(p.image_alt || p.name)}">
          <button class="view-project" type="button" data-title="${esc(p.name)}" data-description="${esc(p.description || p.short_description || '')}" data-technologies="${esc(tech.join(', '))}">+</button>
        </div><div class="project-info"><small>${esc(kicker)}</small><h3>${esc(p.name)}</h3><p>${esc(p.short_description || p.description || '')}</p>
        <div class="project-tech">${tech.map(t=>`<em>${esc(t)}</em>`).join('')}${p.live_url ? `<a class="project-link" href="${esc(p.live_url)}" rel="noopener noreferrer" target="_blank">Ver Projeto <i class="fa-arrow-up-right-from-square fa-solid"></i></a>` : ''}</div></div></article>`;
    }).join('') : '<p class="projects-loading">Nenhum projeto publicado no momento.</p>';
    document.dispatchEvent(new CustomEvent('portfolio:projects-rendered'));
  };
  client.from('portfolio_projects').select('*').eq('status','published').order('sort_order',{ascending:true}).order('created_at',{ascending:false})
    .then(({data,error}) => { if (error) { grid.innerHTML='<p class="projects-loading">Não foi possível carregar os projetos agora.</p>'; console.error('Projetos:',error); return; } render(data || []); })
    .catch(() => { grid.innerHTML='<p class="projects-loading">Não foi possível carregar os projetos agora.</p>'; });
})();
