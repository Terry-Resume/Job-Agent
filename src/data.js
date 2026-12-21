// A fictional candidate and fictional companies.
export const CANDIDATE = { name: 'Alex Moreno', headline: 'Senior product manager, games and creator tools' }

// Keywords the candidate wants, used to score how well an opening fits.
export const PROFILE = {
  skills: ['roadmap', 'analytics', 'live ops', 'discovery', 'sql', 'planning', 'delivery', 'pricing', 'research'],
  titles: ['product', 'producer', 'program'],
  domains: ['game', 'creator', 'studio'],
  minPay: 130000,
  city: 'los angeles',
  remote: true,
}

// The most each signal can add. They sum to 100, so a perfect match scores 100 and nothing else does.
export const WEIGHTS = { role: 25, skills: 24, pay: 20, location: 15, level: 10, domain: 6 }

const payMid = pay => {
  const n = [...(pay || '').matchAll(/\$\s?(\d+(?:\.\d+)?)\s*(k)?/gi)].map(m => Number(m[1]) * (m[2] ? 1000 : 1))
  return n.length ? n.reduce((a, x) => a + x, 0) / n.length : null
}

export const OUTSIDE = [
  { id: 'out-1', company: 'Tidewater Interactive', title: 'Senior Product Manager, Live Ops', location: 'Remote (US)', pay: '$150K to $180K', summary: 'Own the live ops roadmap for two mobile games, from analytics to event planning.' },
  { id: 'out-2', company: 'Palette & Co', title: 'Product Manager, Creator Tools', location: 'Los Angeles, hybrid', pay: '$140K to $165K', summary: 'Run discovery with video creators and own pricing for a new subscription.' },
  { id: 'out-3', company: 'Northbeam Analytics', title: 'Program Manager, Data Platform', location: 'Remote (US)', pay: '$135K to $155K', summary: 'Planning and delivery across four engineering teams. SQL helps.' },
  { id: 'out-4', company: 'Foxglove Studios', title: 'Game Producer', location: 'Austin, on site', pay: '$110K to $130K', summary: 'Keep a 25-person team on schedule through launch.' },
  { id: 'out-5', company: 'Cardinal Pay', title: 'Principal Product Manager, Payments', location: 'New York, hybrid', pay: '$190K to $220K', summary: 'Lead strategy for merchant payments. Ten years of payments experience expected.' },
]

export const CHECKLIST = [
  { id: 'prd', title: 'Product requirements for a vendor portal', shows: 'Problem framing and success metrics' },
  { id: 'roadmap', title: 'Eighteen-month platform roadmap', shows: 'Prioritizing and telling the story' },
  { id: 'teardown', title: 'Teardown of three payment products', shows: 'Product judgment' },
  { id: 'postmortem', title: 'Post-mortem of a launch-day outage', shows: 'Calm under pressure' },
  { id: 'research', title: 'Synthesis of five user interviews', shows: 'Turning research into decisions' },
  { id: 'api', title: 'API and data model notes', shows: 'Technical depth' },
]

/**
 * 0 to 100, with a reason and its points for every signal, so the score can be argued with.
 * Signals can also subtract: a role that asks for more seniority than the profile loses points.
 */
export function fit(job, profile = PROFILE, w = WEIGHTS) {
  const text = `${job.title} ${job.summary}`.toLowerCase()
  const reasons = []
  const add = (pts, why) => { reasons.push({ pts: Math.round(pts), why }) }

  add(profile.titles.some(t => job.title.toLowerCase().includes(t)) ? w.role : 0, profile.titles.some(t => job.title.toLowerCase().includes(t)) ? 'right kind of role' : 'different kind of role')
  const skills = profile.skills.filter(s => text.includes(s))
  add(Math.min(w.skills, skills.length * (w.skills / 3)), skills.length ? `mentions ${skills.join(', ')}` : 'none of the target skills mentioned')

  const mid = payMid(job.pay)
  if (/revenue share/i.test(job.pay || '')) add(w.pay * 0.25, 'revenue share, no salary')
  else if (mid == null) add(w.pay * 0.5, 'pay not listed')
  else add(Math.min(1, mid / profile.minPay) * w.pay, mid >= profile.minPay ? 'pay meets the target' : `pay about ${Math.round((1 - mid / profile.minPay) * 100)}% under the target`)

  const loc = (job.location || '').toLowerCase()
  if (/remote/.test(loc)) add(w.location, 'remote')
  else if (loc.includes(profile.city)) add(w.location * 0.6, `${job.location}, in the home city`)
  else add(0, `${job.location}, would mean moving`)

  if (/\bprincipal\b|\bdirector\b|\bten years\b|\b10\+? years\b/.test(text)) add(-w.level * 1.5, 'asks for more seniority than the profile')
  else if (/\bsenior\b|\blead\b/.test(text)) add(w.level, 'senior level, matches the profile')
  else add(w.level * 0.5, 'level not stated')

  if (profile.domains.some(d => text.includes(d) || (job.company || '').toLowerCase().includes(d))) add(w.domain, 'games or creator tools')

  const score = Math.max(0, Math.min(100, reasons.reduce((a, r) => a + r.pts, 0)))
  return { score, reasons }
}
