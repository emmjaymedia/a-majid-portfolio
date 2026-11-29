export const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function safeURL(value, local = false) {try {const u = new URL(value, location.origin);return ['https:','http:'].includes(u.protocol) && (local || u.origin !== location.origin || /^https?:/.test(value)) ? u.href : '';} catch {return '';}}
let clientPromise;
export async function client() {
  if (!clientPromise) clientPromise = (async()=>{const c=await fetch('/cms-config.json').then(r=>r.json());if(!c.supabaseUrl||!c.publishableKey)return null;const {createClient}=await import('https://esm.sh/@supabase/supabase-js@2.110.2');return createClient(c.supabaseUrl,c.publishableKey);})();
  return clientPromise;
}
export async function projects(admin=false) {
 if(admin) {
  const db=await client();
  if(!db)throw new Error('Content service is not connected yet. Complete the setup in cms/SETUP.md.');
  const {data,error}=await db.from('portfolio_projects').select('*').order('sort_order');
  if(error)throw error;
  return data;
 }
 try {
  const config=await fetch('/cms-config.json').then(response=>response.json());
  if(config.supabaseUrl&&config.publishableKey) {
   const endpoint=new URL('/rest/v1/portfolio_projects?select=*&published=eq.true&order=sort_order',config.supabaseUrl);
   const response=await fetch(endpoint,{
    headers:{apikey:config.publishableKey},
    signal:AbortSignal.timeout(4500)
   });
   if(response.ok)return await response.json();
  }
 } catch {
  // The public portfolio can still show its bundled case studies.
 }
 const response=await fetch('/projects.json');
 if(!response.ok)throw new Error('Projects could not be loaded.');
 return response.json();
}
const excludedProjects = new Set(['forma', 'zest', 'dalo-crm', 'darlo-crm'])
export const isFeaturedProject = project => project.published && !excludedProjects.has(project.slug)

export function study(project) {
 const e = escapeHTML
 const paragraphs = value => (value || '').trim().split(/\n+/).filter(Boolean)
  .map(line => `<p>${e(line)}</p>`).join('')
 const section = (title, body, media = '') => body || media
  ? `<section class="case-section"><h2>${e(title)}</h2><div class="case-section-body">${body}</div>${media}</section>`
  : ''
 const metadata = [['Discipline', project.category], ['Year', project.year]]
 const hero = project.editorial?.hero ?? {url: project.cover, alt: project.alt}
 const cover = hero.url && safeURL(hero.url, true)
 const dimensions = item => Number.isInteger(item.width) && Number.isInteger(item.height)
  ? ` width="${item.width}" height="${item.height}"`
  : ''
 const livePreview = (url, title, caption, siteName) => `<figure class="case-live-preview">
   <figcaption>
    <span>${caption}</span>
    <a href="${url}" target="_blank" rel="noopener noreferrer">Open ${siteName} in a new tab</a>
   </figcaption>
   <iframe class="case-cover" src="${url}" title="${title}" loading="lazy" sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox allow-downloads"></iframe>
  </figure>`
 const editorialSections = project.editorial?.sections?.map(chapter => {
  const media = chapter.images.map(row => {
   const figures = row.filter(item => item.url && safeURL(item.url, true)).map(item => `<figure>
    <img src="${e(safeURL(item.url, true))}" alt="${e(item.alt)}"${dimensions(item)} loading="lazy" decoding="async">
   </figure>`).join('')
   return figures ? `<div class="case-editorial-images">${figures}</div>` : ''
  }).join('')
  const welcome = project.slug === 'clario' && chapter.title === 'Early access and roadmap'
   ? `<div class="case-editorial-images">${livePreview('https://www.clario.click/', 'Clario welcome and waitlist preview', 'Live welcome screen. Select Waitlist to open the signup page.', 'Clario')}</div>`
   : ''
  return section(chapter.title, paragraphs(chapter.text), media + welcome)
 }).join('')
 const liveHero = {
  clario: ['https://www.clario.click/home', 'Interactive Clario website preview',
   'Live preview. Scroll inside to try the walkthrough.', 'Clario'],
  'vora-studio': ['https://vora-studio-sable.vercel.app/', 'Interactive VORA Studio website preview',
   'Live preview. Scroll inside to explore the studio, projects, and journal.', 'VORA Studio']
 }[project.slug]
 const gallery = (project.gallery || []).filter(item => item.url && safeURL(item.url, true))
 const links = (project.links || []).filter(link => link.url && safeURL(link.url))
 return `<article class="case-article">
  <div class="case-intro">
   <h1>${e(project.title)}</h1>
   <div class="case-lead">${paragraphs(project.description)}</div>
   <dl class="case-meta">${metadata.filter(([, value]) => value).map(([label, value]) =>
    `<div><dt>${label}</dt><dd>${e(value)}</dd></div>`).join('')}</dl>
  </div>
  ${liveHero ? livePreview(...liveHero) :
   cover ? `<img class="cover case-cover" src="${e(cover)}" alt="${e(hero.alt)}"${dimensions(hero)} fetchpriority="high">` : ''}
  ${editorialSections || section('The brief', paragraphs(project.problem)) + section('Approach', paragraphs(project.solution))}
  ${section('Tools & technologies', project.stack?.length
   ? `<ul class="case-tools">${project.stack.map(tool => `<li>${e(tool)}</li>`).join('')}</ul>`
   : '')}
  ${gallery.length ? `<section class="case-gallery">
   <h2>Project details</h2>
   <div class="case-gallery-grid">${gallery.map(item => `<figure>
    <img src="${e(safeURL(item.url, true))}" alt="${e(item.alt)}" loading="lazy" decoding="async">
    ${item.caption ? `<figcaption>${e(item.caption)}</figcaption>` : ''}
   </figure>`).join('')}</div>
  </section>` : ''}
  ${section('Explore the project', links.length ? `<div class="case-links">${links.map(link =>
   `<a href="${e(safeURL(link.url))}" target="_blank" rel="noopener noreferrer">${e(link.label)}</a>`).join('')}</div>` : '')}
 </article>`
}
