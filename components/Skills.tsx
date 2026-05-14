'use client'

import { useInView } from 'react-intersection-observer'
import { Code, Database, Layers, Server, Smartphone, Cpu } from 'lucide-react'

const skillCategories = [
  {
    icon: Code,
    title: 'Web Development',
    skills: [
      { name: 'Next.js / React.js', level: 85 },
      { name: 'Node.js / Express.js', level: 80 },
      { name: 'Flask (Python)', level: 80 },
      { name: 'Tailwind CSS', level: 85 },
      { name: 'ASP.NET', level: 70 },
    ],
  },
  {
    icon: Smartphone,
    title: 'Android Development',
    skills: [
      { name: 'Kotlin', level: 85 },
      { name: 'Jetpack Compose', level: 82 },
      { name: 'TensorFlow Lite', level: 78 },
      { name: 'Google ML Kit', level: 80 },
      { name: 'Firebase', level: 78 },
    ],
  },
  {
    icon: Cpu,
    title: 'AI & Automation',
    skills: [
      { name: 'n8n (Workflow Automation)', level: 85 },
      { name: 'RAG Pipelines', level: 80 },
      { name: 'AI Agents', level: 78 },
      { name: 'Pinecone (Vector DB)', level: 75 },
      { name: 'Retell AI', level: 72 },
    ],
  },
  {
    icon: Layers,
    title: 'MLOps & Data',
    skills: [
      { name: 'MLflow', level: 78 },
      { name: 'DVC / DagsHub', level: 75 },
      { name: 'Docker Compose', level: 75 },
      { name: 'Apache Airflow', level: 70 },
      { name: 'Pandas / NumPy', level: 80 },
    ],
  },
  {
    icon: Database,
    title: 'Databases',
    skills: [
      { name: 'MongoDB', level: 82 },
      { name: 'MS SQL', level: 78 },
      { name: 'Supabase', level: 74 },
      { name: 'Firebase Realtime DB', level: 78 },
      { name: 'Pinecone', level: 74 },
    ],
  },
  {
    icon: Server,
    title: 'Languages & Tools',
    skills: [
      { name: 'Python', level: 85 },
      { name: 'JavaScript / TypeScript', level: 83 },
      { name: 'Java / C++', level: 75 },
      { name: 'Git / GitHub', level: 88 },
      { name: 'Linux / Postman / AWS', level: 75 },
    ],
  },
]

export default function Skills() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section id="skills" className="section-container bg-gradient-to-b from-transparent via-emerald-950/20 to-transparent">
      <div ref={ref} className={`${inView ? 'animate-fade-in' : 'opacity-0'}`}>
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Skills & <span className="gradient-text">Expertise</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-500 to-accent-500 mx-auto mb-8"></div>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            A comprehensive overview of my technical skills and proficiency levels
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => {
            const Icon = category.icon
            return (
              <div
                key={index}
                className="card-gradient rounded-xl p-6 hover:border-primary-500/50 transition-all duration-300 group"
              >
                {/* Category Header */}
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary-600 to-accent-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Icon size={24} className="text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-100">{category.title}</h3>
                </div>

                {/* Skills List */}
                <div className="space-y-4">
                  {category.skills.map((skill, i) => (
                    <div key={i}>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-gray-300 text-sm font-medium">{skill.name}</span>
                        <span className="text-primary-400 text-sm font-semibold">{skill.level}%</span>
                      </div>
                      <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-primary-600 to-accent-600 rounded-full transition-all duration-1000 ease-out"
                          style={{
                            width: inView ? `${skill.level}%` : '0%',
                            transitionDelay: `${i * 0.1}s`,
                          }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>

        {/* Additional Info */}
        <div className="mt-16 card-gradient rounded-xl p-8 text-center">
          <h3 className="text-2xl font-bold text-gray-100 mb-4">
            Always Learning, Always Growing
          </h3>
          <p className="text-gray-400 max-w-3xl mx-auto leading-relaxed">
            As a CS senior at FAST-NUCES, I've built real skills across full stack engineering, native Android, 
            AI automation, and MLOps — through both professional roles and independent projects. I'm AWS certified, 
            a 2x Dean's Honor List recipient, and constantly exploring new tools at the intersection of AI and engineering.
          </p>
        </div>
      </div>
    </section>
  )
}

