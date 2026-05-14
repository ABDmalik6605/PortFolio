'use client'

import { useInView } from 'react-intersection-observer'
import { Briefcase, Calendar, MapPin } from 'lucide-react'

const experiences = [
  {
    title: 'Part-Time AI Automation Engineer',
    company: 'DeVinci Codes',
    location: 'Remote, Pakistan',
    period: 'March 2026 - April 2026',
    type: 'Part-Time',
    description: 'Designed and deployed intelligent AI automation workflows, focusing on RAG architecture and agentic data pipelines.',
    responsibilities: [
      'Developed, deployed, and integrated AI agents using n8n',
      'Architected Retrieval-Augmented Generation (RAG) pipelines within n8n to connect AI agents with external vector databases and proprietary data sources',
      'Automated data flow between unstructured sources and model endpoints',
    ],
    technologies: ['n8n', 'RAG Pipelines', 'Pinecone', 'AI Agents', 'Webhooks'],
  },
  {
    title: 'Full Stack Developer Intern',
    company: 'Core Edge Solutions',
    location: 'Pakistan',
    period: 'July 2025 - Dec 2025',
    type: 'Internship',
    description: 'Contributed to the design and development of web applications as part of a professional development team.',
    responsibilities: [
      'Built and maintained full-stack web applications using Next.js and Flask',
      'Gained hands-on experience with Tailwind CSS and modern frontend tooling',
      'Integrated AI voice agents using Retell AI into production applications',
      'Collaborated with team members using Git and agile development practices',
    ],
    technologies: ['Next.js', 'Flask', 'Tailwind CSS', 'Retell AI', 'JavaScript', 'Python', 'Git'],
  },
  {
    title: 'Android Developer Intern',
    company: 'Analyzinn Solutions',
    location: 'Remote, Lahore, Pakistan',
    period: 'July 2024 - Oct 2024',
    type: 'Internship',
    description: 'Built modular, client-facing Android features in an Agile team environment following industry standards.',
    responsibilities: [
      'Delivered client-facing Android features using Kotlin and Jetpack Compose',
      'Implemented UI/UX designs and maintained version control for production projects',
      'Followed Agile practices across sprint planning, daily standups, and code reviews',
    ],
    technologies: ['Kotlin', 'Jetpack Compose', 'XML', 'Android Studio', 'Firebase', 'Git'],
  },
]

export default function Experience() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section id="experience" className="section-container bg-gradient-to-b from-transparent via-emerald-950/20 to-transparent">
      <div ref={ref} className={`${inView ? 'animate-fade-in' : 'opacity-0'}`}>
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-500 to-accent-500 mx-auto mb-8"></div>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Professional internship experiences that shaped my development journey
          </p>
        </div>

        {/* Experience Timeline */}
        <div className="max-w-4xl mx-auto space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="card-gradient rounded-xl p-8 hover:border-primary-500/50 transition-all duration-300 relative overflow-hidden group"
            >
              {/* Decorative gradient */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-primary-600/10 to-accent-600/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity"></div>

              <div className="relative z-10">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                  <div className="flex-1">
                    {/* Job Title */}
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-12 h-12 bg-gradient-to-br from-primary-600 to-accent-600 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Briefcase size={24} className="text-white" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-gray-100">{exp.title}</h3>
                        <p className="text-xl text-primary-400">{exp.company}</p>
                      </div>
                    </div>
                  </div>

                  {/* Type Badge */}
                  <span className="inline-block px-4 py-2 bg-accent-500/20 text-accent-400 rounded-full text-sm font-semibold mt-4 md:mt-0">
                    {exp.type}
                  </span>
                </div>

                {/* Location & Period */}
                <div className="flex flex-wrap gap-4 mb-4 text-gray-400">
                  <div className="flex items-center gap-2">
                    <MapPin size={16} />
                    <span>{exp.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar size={16} />
                    <span>{exp.period}</span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-gray-400 mb-4">{exp.description}</p>

                {/* Responsibilities */}
                <div className="mb-4">
                  <h4 className="text-lg font-semibold text-gray-300 mb-3">Key Responsibilities:</h4>
                  <ul className="space-y-2">
                    {exp.responsibilities.map((resp, i) => (
                      <li key={i} className="text-gray-400 flex items-start">
                        <span className="text-primary-400 mr-3 mt-1">▹</span>
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technologies */}
                <div>
                  <h4 className="text-sm font-semibold text-gray-400 mb-2">Technologies Used:</h4>
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-gray-800 text-gray-300 text-sm rounded-full border border-gray-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

