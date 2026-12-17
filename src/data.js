// A fictional candidate and fictional companies.
export const CANDIDATE = { name: 'Alex Moreno', headline: 'Senior product manager, games and creator tools' }

// Keywords the candidate wants, used to score how well an opening fits.
export const PROFILE = {
  skills: ['roadmap', 'analytics', 'live ops', 'discovery', 'sql', 'planning', 'delivery', 'pricing', 'research'],
  titles: ['product', 'producer', 'program'],
  remote: true,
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

/** 0 to 100, with the reasons, so the score can be argued with. */
export function fit(job) {
  const text = `${job.title} ${job.summary}`.toLowerCase()
  const reasons = []
  let score = 20
  if (PROFILE.titles.some(t => job.title.toLowerCase().includes(t))) { score += 30; reasons.push('Right kind of role') }
  const skills = PROFILE.skills.filter(s => text.includes(s))
  score += Math.min(36, skills.length * 12)
  if (skills.length) reasons.push(`Mentions ${skills.join(', ')}`)
  if (/remote/i.test(job.location)) { score += 14; reasons.push('Remote') } else reasons.push(job.location)
  return { score: Math.min(100, score), reasons }
}
