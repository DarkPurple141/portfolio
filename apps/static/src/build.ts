import hbs from 'handlebars'
import fs from 'fs'
import { prisma } from '@portfolio/db'

async function main() {
  // Within a start year, ongoing roles (no end date) lead.
  const allJobs = await prisma.job.findMany({
    orderBy: [
      { start_date: 'desc' },
      { end_date: { sort: 'desc', nulls: 'first' } },
      { id: 'asc' },
    ],
  })
  // Roles that ended before this year collapse to one line in print.
  const EARLIER_BEFORE = 2020
  const isEarlier = (job: (typeof allJobs)[number]) =>
    job.end_date !== null && job.end_date < EARLIER_BEFORE
  const jobs = allJobs.filter((job) => !isEarlier(job))
  const earlierJobs = allJobs.filter(isEarlier)
  const qualifications = await prisma.qualification.findMany()
  const skills = await prisma.skill.findMany({ orderBy: { category: 'asc' } })
  const user = await prisma.user.findFirst({
    where: { email: 'alex.hinds141@gmail.com' },
    include: { socials: true },
  })
  // Work sites already appear in Experience; keep the footer to one line.
  const WORK_SITES = ['https://usehalyard.ai', 'https://halyard.studio']
  if (user) {
    user.socials = user.socials.filter((s) => !WORK_SITES.includes(s.url))
  }

  const skillsByCategory = skills.reduce(
    (acc, skill) => {
      if (!acc[skill.category]) acc[skill.category] = []
      acc[skill.category].push(skill.name)
      return acc
    },
    {} as Record<string, string[]>,
  )

  const fileUrl = new URL('index.template.hbs', import.meta.url)

  fs.readFile(fileUrl, (err, rawTemplate) => {
    if (err) {
      console.error(err)
      return
    }

    const file = rawTemplate.toString()
    const template = hbs.compile(file)
    const compiled = template({
      jobs,
      earlierJobs,
      qualifications,
      skillsByCategory,
      published_year: new Date().getFullYear(),
      user,
    })

    const outputUrl = new URL('../static/index.html', import.meta.url)

    fs.writeFileSync(outputUrl, compiled)
  })
}

main()
