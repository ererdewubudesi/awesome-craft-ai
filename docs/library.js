// A page snapshot is bundled for offline use. A complete, newer README wins on load.
(function (scope) {
  'use strict'
  const categories = ['Evaluation', 'Datasets', 'Applications']
  const rawURL = 'https://raw.githubusercontent.com/ererdewubudesi/awesome-craft-ai/main/README.md'
  const text = s => s.trim().replace(/\\\|/g,'|').replace(/\*\*|`/g,'').replace(/&amp;/g,'&')
  function parse(md) {
    if (typeof md !== 'string' || md.length > 2000000) throw new Error('Missing paper list')
    const date = md.match(/Updated\s+(\d{1,2}\s+[a-zA-Z]+\s+\d{4})/i)?.[1]
    const time = Date.parse(date + ' 12:00 UTC')
    if (!Number.isFinite(time)) throw new Error('Missing collection date')
    const papers = [], used = new Set()
    let section
    for (const raw of md.split(/\r?\n/)) {
      const line = raw.trim()
      if (line.startsWith('## ')) section = line.slice(3).trim()
      if (!categories.includes(section) || !line.startsWith('|')) continue
      const cells = line.slice(1).replace(/\|$/, '').split(/(?<!\\)\|/).map(text)
      if (cells[0]==='Craft' || /^:?-+:?$/.test(cells[0])) continue
      const [craft, link, venue, summary] = cells
      const match = link?.match(/^\[(.+)\]\((https?:\/\/[^\s]+)\)$/)
      if (!match || cells.length !== 4 || !craft || !venue || !summary) throw new Error('Incomplete record')
      const [, title, url] = match
      const parsed = new URL(url)
      if (!['http:','https:'].includes(parsed.protocol) || used.has(url)) throw new Error('Invalid or duplicate link')
      used.add(url)
      const [name, ...other] = craft.split(/<br\s*\/?>/i)
      const detail = name==='Multi-domain' ? other.join(' ') : ''
      const domains = detail ? [name] : [name,...other]
      const year = venue.match(/\b(?:19|20)\d\d\b/)?.[0] || ''
      const abstract = summary.replace(/<br\s*\/?>/gi,' ')
      const search = [title,venue,domains.join(' '),detail,section,abstract].join(' ').toLowerCase()
      papers.push({title,url,craft:domains.join(' & '),domains,detail,venue,year,abstract,section,search})
    }
    for (const key of categories) {
      const count = md.match(new RegExp('\\*\\*'+key+'\\*\\*\\s*·\\s*(\\d+)\\s+papers?', 'i'))?.[1]
      if (count === undefined || Number(count)!==papers.filter(p=>p.section===key).length) throw new Error('Paper count mismatch')
    }
    if (!papers.length) throw new Error('Empty paper list')
    return {papers, date, time}
  }
  scope.CraftLibrary = {parse, categories, rawURL}
})(globalThis)
