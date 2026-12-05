-- Execute no Supabase SQL Editor para habilitar o cadastro completo de projetos.
alter table public.portfolio_projects
  add column if not exists kicker text,
  add column if not exists project_year integer,
  add column if not exists short_description text,
  add column if not exists image_alt text,
  add column if not exists sort_order integer not null default 0;

-- Bucket público para as imagens de capa enviadas pelo painel.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('portfolio-projects', 'portfolio-projects', true, 10485760, array['image/png','image/jpeg','image/webp'])
on conflict (id) do update set public = true, file_size_limit = 10485760,
  allowed_mime_types = array['image/png','image/jpeg','image/webp'];

drop policy if exists "Public can view portfolio project images" on storage.objects;
create policy "Public can view portfolio project images" on storage.objects
for select using (bucket_id = 'portfolio-projects');

drop policy if exists "Authenticated admins upload portfolio project images" on storage.objects;
create policy "Authenticated admins upload portfolio project images" on storage.objects
for insert to authenticated with check (bucket_id = 'portfolio-projects');

drop policy if exists "Authenticated admins update portfolio project images" on storage.objects;
create policy "Authenticated admins update portfolio project images" on storage.objects
for update to authenticated using (bucket_id = 'portfolio-projects') with check (bucket_id = 'portfolio-projects');

drop policy if exists "Authenticated admins delete portfolio project images" on storage.objects;
create policy "Authenticated admins delete portfolio project images" on storage.objects
for delete to authenticated using (bucket_id = 'portfolio-projects');

-- Migra os cinco projetos que já estavam escritos diretamente no HTML.
insert into public.portfolio_projects
  (name, category, kicker, project_year, short_description, description, image_url, image_alt, live_url, technologies, featured, status, sort_order)
select v.name, 'web', v.kicker, 2026, v.short_description, v.description,
       v.image_url, v.image_alt, v.live_url, v.technologies, true, 'published', v.sort_order
from (values
  ('Nexus Log','WEBSITE · 2026','Website institucional desenvolvido para uma transportadora.','Website institucional desenvolvido para uma transportadora, com foco em apresentação dos serviços, credibilidade da empresa e uma experiência de navegação moderna e responsiva.','imagens/nexus.webp','Transportadora','https://projeto-nexuslog.vercel.app/',array['HTML5','CSS3','JavaScript'],1),
  ('Passo Labs','E-COMMERCE · 2026','Website desenvolvido para uma empresa de tênis esportivos.','Website institucional desenvolvido para o segmento de tênis esportivos, com apresentação de produtos, informações da empresa e experiência moderna em HTML5, CSS3 e JavaScript.','imagens/passo.webp','Website Passo Labs','https://projeto-passo.vercel.app/',array['HTML5','CSS3','JavaScript'],2),
  ('Petlove','E-COMMERCE · 2026','Website desenvolvido para pet shop e cuidados animais.','Website desenvolvido para uma empresa de pet shop e produtos para animais, com apresentação de produtos, serviços, informações da empresa e uma experiência de navegação moderna e responsiva.','imagens/petlove.webp','Petlove - Pet Shop e Cuidados Animais','https://projeto-petlove.vercel.app/',array['HTML5','CSS3','JavaScript'],3),
  ('Galeria de Supercarros','WEBSITE · 2026','Galeria de supercarros com fichas técnicas e navegação interativa.','Galeria interativa de supercarros que combina design premium, fichas técnicas detalhadas, animações modernas e navegação responsiva para uma experiência imersiva.','imagens/supercar.webp','Galeria de Supercarros','https://projeto-supercar.vercel.app/',array['HTML','JavaScript puro','Tailwind CSS','Python 3','Flask','SQLite','CSS3','Jinja2'],4),
  ('Mercado Jesi','E-COMMERCE · 2026','Plataforma digital desenvolvida para o segmento supermercadista, com catálogo de produtos e ofertas.','Plataforma de e-commerce desenvolvida para o segmento supermercadista, com catálogo de produtos, categorias, ofertas e recursos de navegação, proporcionando uma experiência de compra moderna, intuitiva e eficiente.','imagens/mercado-jesi.webp','Mercado Jesi','https://mercado-jesi.vercel.app/',array['HTML5','CSS3','JavaScript'],5)
) as v(name,kicker,short_description,description,image_url,image_alt,live_url,technologies,sort_order)
where not exists (select 1 from public.portfolio_projects p where lower(p.name)=lower(v.name));
