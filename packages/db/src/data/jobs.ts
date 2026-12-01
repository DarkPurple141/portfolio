import type { Job } from '../../prisma/generated/client'

export const jobData: Omit<Job, 'id'>[] = [
  {
    title: 'Founding Product & Engineering Lead',
    company: 'Lorikeet',
    href: 'https://lorikeetcx.ai',
    start_date: new Date('2023').getFullYear(),
    end_date: new Date('2026').getFullYear(),
    description:
      'Employee #2 at Lorikeet, an AI-native CX platform. I drove the technical and product foundations as we grew from pre-revenue to Series B - including building the team from 3-30+ across engineering, design and FDE',
    extended_description: `I wanted to go deep on AI in a high-agency, high-velocity environment, so I joined as employee #2 of Lorikeet. I drove the technical and product foundations as we grew from pre-revenue to Series B. My role was cross-functional:

- I worked across design — I hired the entire design team, drove the iteration and development of the brand and product UI foundations, worked with external contractors on ideation and bridged the gap into technical implementation.
- I worked across product — I drove the evolution of the workflow editor, the application and product taxonomy, the LLM controllers and design, the data flows and much more. At a startup I found this role the most challenging and rewarding. Every day in the age of coding agents and LLM-generated code is an opportunity for the product to fray or turn into a feature fountain. Keeping it level is a habit.
- I worked across engineering, creating a system of runbooks and technical processes, guiding the development and evolution of our infrastructure, running technical learning sessions and providing guidance to juniors. I focused increasingly on product and design over the course of my tenure, but over the first 18 months I led all the dev productivity metrics.

We moved from having a product that was more mechanical turk than real software to a key part of operational infrastructure serving tens of thousands of customer requests every day for companies across the globe.`,
  },
  {
    title: 'Senior Software Engineer',
    company: 'Atlassian Design System',
    href: 'https://atlassian.design',
    start_date: new Date('2020').getFullYear(),
    end_date: new Date('2023').getFullYear(),
    description:
      'Took a leading role in evolving the Atlassian Design System, working closely with designers to build a new generation of components and tools. Led the architecture and rollout of new spacing and typography foundations across the company.',
    extended_description: `I was a technical lead within the design system team, driving architecture decisions that affected every product at Atlassian. I led the rollout of new spacing and typography token foundations — a company-wide migration touching hundreds of components and thousands of consumers. I worked cross-functionally with the design org to shape the component API surface area and mentored engineers across the team.`,
  },
  {
    title: 'Senior Software Engineer',
    company: 'Atlassian',
    href: 'https://atlassian.com',
    start_date: new Date('2019').getFullYear(),
    end_date: new Date('2020').getFullYear(),
    description:
      "Built and rolled out a real user monitoring system across Atlassian's cloud and server products using Node.js, Docker, AWS and Go.",
    extended_description: null,
  },
  {
    title: 'Web Developer',
    company: 'Kayo Sports',
    href: 'https://www.kayosports.com.au/',
    start_date: new Date('2018').getFullYear(),
    end_date: new Date('2019').getFullYear(),
    description:
      'Helped build and launch a new sports video streaming platform for the web with React and Node.js.',
    extended_description: null,
  },
  {
    title: 'Developer',
    company: 'Buy Somewhere',
    start_date: new Date('2017').getFullYear(),
    end_date: new Date('2017').getFullYear(),
    href: 'https://www.buysomewhere.com/',
    description:
      'Worked as a core developer on an independent game label, launching an augmented reality Monopoly-esque game for mobile. I was a part of a small team driving the games geo-location mechanics.',
    extended_description: null,
  },
  {
    title: 'Head of AI (Fractional)',
    company: 'Qwilr',
    href: 'https://qwilr.com',
    start_date: new Date('2026').getFullYear(),
    end_date: new Date('2026').getFullYear(),
    description:
      'Led AI culture and behaviour change at Qwilr, a Series C+ proposal engine and CRM. By auditing bottlenecks, re-evaluating existing approaches and making targeted process changes, we drove a 3x increase in median output across the R&D organisation.',
    extended_description: `A fractional engagement from February to November 2026. Qwilr was already using AI across R&D, so the work was about pulling more out of tools the team already had rather than introducing new ones:

- Re-evaluated how teams were using AI day to day, and which existing approaches were holding them back.
- Audited the delivery process end to end to find where work was actually bottlenecked.
- Made targeted changes to process, rather than a wholesale reorganisation, and backed them with culture and behaviour change across the R&D organisation.

The result was a 3x increase in median output from the R&D organisation.`,
  },
  {
    title: 'CTO (Fractional)',
    company: 'Ajust (Acquired by Maurice Blackburn)',
    href: 'https://ajust.com.au',
    start_date: new Date('2026').getFullYear(),
    end_date: new Date('2026').getFullYear(),
    description:
      'Took Ajust, an AI consumer advocacy platform, from a three-year-old pre-revenue product to a mature offering. Led the technical direction and steered the product with a lean team through to acquisition by Australian law firm Maurice Blackburn. Ongoing advisory.',
    extended_description: `When I joined, Ajust's product was three years old and still pre-revenue. I led the technical direction and steered the product with a lean team, turning it into a mature offering, and moved the company toward acquisition by Maurice Blackburn, the Australian law firm.

The engagement ran through December 2026 and ended in a successful exit. I continue to work with the team in an ongoing advisory capacity.`,
  },
  {
    title: 'Founder',
    company: 'Halyard',
    href: 'https://usehalyard.ai',
    start_date: new Date('2026').getFullYear(),
    end_date: null,
    description:
      'Building an AI context platform that routes agents to the right experts when they hit knowledge gaps, turning team expertise into reusable organizational memory.',
    extended_description: null,
  },
  {
    title: 'Consultant & Advisor',
    company: 'Halyard Studio',
    href: 'https://halyard.studio',
    start_date: new Date('2015').getFullYear(),
    end_date: null,
    description:
      'Consulting on AI product strategy, engineering leadership, and applying AI to business problems. Started a development studio, and since been focused on AI enablement and organisational change.',
    extended_description: null,
  },
  {
    title: 'Open Source Contributor',
    company: 'Web / OSS',
    href: 'https://github.com/DarkPurple141/eslint-codemod-utils',
    start_date: new Date('2018').getFullYear(),
    end_date: null,
    description:
      'Contributed regularly to OSS projects including @compiled, @emotion, storybook-addon-performance and eslint-codemod-utils. I see OSS contribution as an important part of being a developer.',
    extended_description: null,
  },
  {
    title: 'TA / Tutor',
    company: 'University of New South Wales',
    href: 'https://teaching.alhinds.com',
    start_date: new Date('2016').getFullYear(),
    end_date: new Date('2019').getFullYear(),
    description:
      "Tutored and acted as a lecturer's assistant in UNSW's foundational computer science subjects since 2016. In 2018, I helped architect a new JavaScript and UI course.",
    extended_description: null,
  },
  {
    title: 'Deputy Editor (Sport & Tech)',
    company: 'The Guardian',
    href: 'https://www.theguardian.com/',
    start_date: new Date('2015').getFullYear(),
    end_date: new Date('2016').getFullYear(),
    description:
      "Acted as digital producer for the Guardian's data visualisation projects. Wrote news and features, took charge of community engagement, ran liveblogs, and commissioned work from external contributors.",
    extended_description: null,
  },
  {
    title: 'Journalist / Digital Producer',
    company: 'SBS',
    href: 'https://sbs.com.au/',
    start_date: new Date('2011').getFullYear(),
    end_date: new Date('2015').getFullYear(),
    description:
      "Wrote op-eds, news, liveblogs and other features for SBS's online sport platforms. Covered the Tour de France on location as part of the broadcast team. Hosted and produced a revamped SBS Cycling podcast, which twice featured among iTunes top-10 sports podcasts.",
    extended_description: null,
  },
]
