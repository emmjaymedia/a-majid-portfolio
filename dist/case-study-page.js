import {isFeaturedProject, projects, study} from './cms-data.js'

const content = document.querySelector('#case-content')
const navigation = document.querySelector('.case-navigation')
const nextLink = navigation.querySelector('.case-next')

try {
  const slug = new URLSearchParams(location.search).get('slug')
    || decodeURIComponent(location.pathname.split('/').filter(Boolean).pop())
  const [list, bundled] = await Promise.all([
    projects(),
    fetch('/projects.json').then(response => response.ok ? response.json() : []).catch(() => [])
  ])
  const project = list.find(item => item.slug === slug && item.published)

  if (!project) {
    document.title = 'Project not found — A. Majid'
    content.innerHTML = '<h1>Project not found</h1><p>This project may have moved or is not published yet.</p>'
  } else {
    const editorial = bundled.find(item => item.slug === slug)
    const story = {...project}
    story.editorial = editorial?.editorial
    if (editorial && (!story.description?.trim() || /^Explore the .+ project and its visual presentation\.$/.test(story.description))) {
      story.description = editorial.description
    }
    // Keep edits from the CMS and enrich older records with bundled material.
    for (const key of ['problem', 'solution']) {
      if (!story[key]?.trim()) story[key] = editorial?.[key]
    }
    for (const key of ['gallery', 'stack']) {
      if (!story[key]?.length) story[key] = editorial?.[key]
    }
    document.title = project.title + ' — A. Majid'
    content.innerHTML = study(story)

    const featured = list.filter(isFeaturedProject)
    const index = featured.findIndex(item => item.slug === slug)
    const next = featured.length ? featured[(index + 1) % featured.length] : undefined
    if (next && next.slug !== slug) {
      nextLink.href = '/case-study.html?slug=' + encodeURIComponent(next.slug)
      nextLink.querySelector('strong').textContent = next.title + ' →'
      navigation.hidden = false
    }
  }
} catch {
  content.innerHTML = '<h1>Unable to load this project</h1><p>Please refresh the page or return to all projects.</p>'
} finally {
  content.removeAttribute('aria-busy')
}
