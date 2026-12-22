import { readFileSync, writeFileSync, mkdirSync, copyFileSync, rmSync } from 'node:fs'
import assert from 'node:assert/strict'

const base = 'https://yuzhoutian.github.io/Portfolio/'
const projects = JSON.parse(readFileSync('projects.json', 'utf8'))
const visible = projects.filter(p => !p.hidden).sort((a,b) => Number(!!b.featured) - Number(!!a.featured))
const escape = text => text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const number = n => String(n).padStart(2,'0')
const link = (url,label) => `<a href="${escape(url)}">${escape(label)} <span aria-hidden="true">↗</span></a>`
assert(visible.length, 'Add a visible project')
rmSync('dist',{recursive:true,force:true})
mkdirSync('dist/images',{recursive:true})
for (const name of ['styles.css','icon.svg','share.png']) copyFileSync(name,'dist/'+name)
const cards = visible.map((p,i) => {
  for (const key of ['name','category','description','image','alt']) {
    assert(typeof p[key] === 'string' && p[key].trim(), 'Missing '+key+' for project '+(i+1))
  }
  assert(/^[\w-]+\.(jpg|webp|png|svg)$/.test(p.image), 'Invalid filename '+p.image)
  for (const url of [p.url,p.source]) if (url) assert(new URL(url).protocol === 'https:', 'Expected HTTPS')
  copyFileSync('images/'+p.image,'dist/images/'+p.image)
  return `<article>
    <figure><img src="images/${p.image}" alt="${escape(p.alt)}" loading="${i?'lazy':'eager'}">
    ${p.image==="trailhead.jpg" ? '<figcaption>© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>, © <a href="https://www.freemap.sk/">Freemap Slovakia</a></figcaption>' : ""}</figure>
    <div>
      <div class="meta">${number(i+1)} / ${escape(p.category)}${p.status?' · '+escape(p.status):''}</div>
      <h3>${escape(p.name)}</h3>
      <p>${escape(p.description)}</p>
      <div class="actions">${p.url?link(p.url,p.button||'Open project'):''}
      ${p.source && p.source!==p.url?link(p.source,'Source'):''}</div>
    </div>
  </article>`
}).join('\n')
const html = readFileSync('template.html','utf8')
  .replaceAll('@base',base).replace('@count',number(visible.length)).replace('@cards',()=>cards)
writeFileSync('dist/index.html', html)
writeFileSync('dist/404.html', `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Page missing · Yuzhou Tian</title><link rel="stylesheet" href="${base}styles.css"><main><h1>Page missing.</h1><a href="${base}">Back to projects</a></main></html>`)
writeFileSync('dist/sitemap.xml', `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${base}</loc></url></urlset>`)


