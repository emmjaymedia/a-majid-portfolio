import {projects, escapeHTML as escape, safeURL} from './cms-data.js'

function collections(category) {
  if (/brand/i.test(category)) return 'brand'
  const tags = []
  if (/product|design|uiux/i.test(category)) tags.push('product')
  if (/engineering|front.end|development/i.test(category)) tags.push('engineering')
  return tags.join(' ')
}

function projectCard(project) {
  const url = '/case-study.html?slug=' + encodeURIComponent(project.slug)
  const title = escape(project.title)
  return `<article class="project" data-collections="${collections(project.category)}">
    <header class="project-meta"><h3>${title}</h3><span>${escape(project.category)}</span></header>
    <a class="project-media" href="${url}" aria-label="Explore ${title}"><img src="${escape(safeURL(project.cover, true))}" alt="${escape(project.alt)}" loading="lazy" decoding="async"></a>
    <div class="project-caption"><p>${escape(project.description)}</p><a href="${url}">View case study</a></div>
  </article>`
}

const excludedProjects = new Set(['forma', 'zest', 'dalo-crm', 'darlo-crm'])

try {
  const list = await projects()
  document.querySelector('.project-list').innerHTML = list.filter(project => project.published && !excludedProjects.has(project.slug)).map(projectCard).join('')
  window.dispatchEvent(new Event('projectsupdated'))
} catch (error) {
  console.error('Using built-in portfolio projects:', error.message)
}
