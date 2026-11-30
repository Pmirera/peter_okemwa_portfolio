export type Project = {
  slug: string
  name: string
  type: string
  description: string
  technologies: string[]
  features: string[]
  liveUrl?: string
  githubUrl?: string
  imageSrc?: string
  imageLabel: string
}

export const contactDetails = {
  email: 'mirerapeter764@gmail.com',
  phone: '+254 713 990 730',
  whatsapp: '+254713990730',
  location: 'Thika, Kenya',
  linkedin: 'https://www.linkedin.com/in/peter-okemwa/',
  github: 'https://github.com/pmirera',
}

export const technologies = ['React', 'Next.js', 'TypeScript', 'Node.js', 'MongoDB']

export const projects: Project[] = [
  {
    slug: 'business-website',
    name: 'Business Website',
    type: 'Website',
    description: 'A modern business website foundation focused on clear communication, responsive presentation and a premium editorial feel.',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    features: ['Responsive page layouts', 'Clear service and contact journeys', 'Accessible, reusable interface components'],
    liveUrl: 'https://peter-okemwa.vercel.app',
    imageSrc: '/projects/business-website.png',
    imageLabel: 'Project preview placeholder',
  },
  {
    slug: 'roots-and-routes-africa',
    name: 'Roots and Routes Africa',
    type: 'Organization website',
    description: 'A content-led website for an organization, designed to make its work and resources easier to discover online.',
    technologies: ['Next.js', 'React', 'Tailwind CSS'],
    features: ['Content-led page structure', 'Responsive reading experience', 'Organization-focused navigation'],
    liveUrl: 'https://rootsandroutes.africa',
    imageSrc: '/projects/roots-and-routes-africa.png',
    imageLabel: 'Project preview placeholder',
  },
]

export const services = [
  { title: 'Business Website Development', description: 'Professional, responsive websites that explain what you do and make it easy for the right people to take the next step.', features: ['Responsive design', 'Clear content structure', 'SEO-ready foundations'] },
  { title: 'E-commerce Development', description: 'Thoughtful online shopping experiences built around product discovery, trust and straightforward customer journeys.', features: ['Product and category flows', 'Cart and checkout foundations', 'Mobile-first experience'] },
  { title: 'Full-Stack Web Applications', description: 'Web applications that connect useful interfaces with reliable backend logic and data workflows.', features: ['Frontend and API development', 'Authentication-ready architecture', 'Database integration'] },
  { title: 'Frontend Development', description: 'Accessible, polished interfaces developed from requirements, designs or an existing product direction.', features: ['React and Next.js', 'Reusable components', 'Performance-minded UI'] },
  { title: 'Website Maintenance and Support', description: 'Practical ongoing support to keep a website current, dependable and ready to improve as needs change.', features: ['Content and dependency updates', 'Bug fixes', 'Continuous improvements'] },
  { title: 'Database Design and Integration', description: 'Structured data foundations that help applications store, retrieve and work with information consistently.', features: ['Schema planning', 'MongoDB and SQL workflows', 'API integration'] },
]

export const processSteps = [
  ['Discovery and Requirements', 'Understand your goals, audience, content and the problem the product needs to solve.'],
  ['Planning and Design', 'Turn requirements into a clear structure, user journey and visual direction.'],
  ['Development', 'Build the experience with reusable, maintainable components and an appropriate technology stack.'],
  ['Testing and Quality Assurance', 'Check responsive behavior, accessibility, functionality and the details that build trust.'],
  ['Deployment', 'Prepare the project for launch and make the transition to a live environment clear.'],
  ['Maintenance and Support', 'Keep the website or application healthy with updates, fixes and focused improvements.'],
]

export const aboutContent = {
  intro: 'I am Peter Okemwa, a full-stack web developer with a background in Information Technology and a growing focus on software engineering and web development.',
  approach: 'I approach technology as a practical problem-solving tool: first understand the need, then shape a clear solution that is useful, accessible and maintainable.',
  background: 'My Information Technology background gives me a broad view of software, systems and users. I enjoy turning business requirements into modern websites and web applications that are easier to use and easier to grow.',
  tools: ['React', 'Next.js', 'TypeScript', 'Node.js', 'MongoDB', 'Tailwind CSS', 'Git', 'GitHub'],
}
