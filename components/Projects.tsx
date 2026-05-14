'use client'

import { useInView } from 'react-intersection-observer'
import { ExternalLink, Github, Code } from 'lucide-react'
import { useState } from 'react'

const projects = [
  {
    title: 'FireFli – AI App for Visually Impaired',
    category: 'Android',
    description: 'Android application assisting visually impaired individuals in daily navigation. Integrates real-time Object Detection and OCR, with TensorFlow Lite and Google ML Kit models running entirely on-device under strict memory constraints.',
    technologies: ['Kotlin', 'Jetpack Compose', 'TensorFlow Lite', 'Google ML Kit', 'Android Studio'],
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&q=80',
    liveUrl: '#',
    githubUrl: 'https://github.com/ABDmalik6605',
    featured: true,
  },
  {
    title: 'FlowSync – n8n Workflow Automation',
    category: 'AI / ML',
    description: 'Automated data pipelines using n8n and Webhooks to sync e-commerce transaction data in real-time. Includes intelligent email processing workflows that parse vendor communications, extract financial data, and route documents to cloud storage.',
    technologies: ['n8n', 'Webhooks', 'RAG Pipelines', 'Pinecone', 'AI Agents'],
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80',
    liveUrl: '#',
    githubUrl: 'https://github.com/ABDmalik6605',
    featured: true,
  },
  {
    title: 'Zuum – AI Agent Interface for Logistics',
    category: 'Full Stack',
    description: 'High-performance frontend built with Next.js for an AI-powered calling agent tailored for truck drivers. Features real-time feedback loops to monitor agent performance and driver interactions.',
    technologies: ['Next.js', 'Retell AI', 'Tailwind CSS', 'JavaScript'],
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
    liveUrl: '#',
    githubUrl: 'https://github.com/ABDmalik6605',
    featured: true,
  },
  {
    title: 'SkillSwap – MERN Stack Marketplace',
    category: 'Full Stack',
    description: 'Full-stack peer-to-peer skills exchange platform with secure user authentication and a matching algorithm connecting users with complementary skill sets.',
    technologies: ['MongoDB', 'Express.js', 'React', 'Node.js', 'JWT'],
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80',
    liveUrl: '#',
    githubUrl: 'https://github.com/ABDmalik6605',
    featured: false,
  },
  {
    title: 'Six Eye Cinema – Booking Platform',
    category: 'Full Stack',
    description: 'Interactive cinema management system built with ASP.NET and Bootstrap. Designed and managed a robust MS SQL relational database backend to handle bookings and schedules.',
    technologies: ['ASP.NET', 'Bootstrap', 'MS SQL', 'C#'],
    image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&q=80',
    liveUrl: '#',
    githubUrl: 'https://github.com/ABDmalik6605',
    featured: false,
  },
  {
    title: 'Sentiment Analysis Engine – NLP',
    category: 'AI / ML',
    description: 'NLP pipeline using TF-IDF vectorization with tokenization and lemmatization to classify sentiment in consumer movie and product reviews. Engineered a Bernoulli Naive Bayes model leveraging missing keywords as significant evidence.',
    technologies: ['Python', 'TF-IDF', 'Naive Bayes', 'NLP', 'Scikit-learn'],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
    liveUrl: '#',
    githubUrl: 'https://github.com/ABDmalik6605',
    featured: false,
  },
  {
    title: 'Multi-Container MLOps Framework',
    category: 'MLOps',
    description: 'Multi-container Docker Compose environment integrating Flask, MLflow, and MongoDB for a unified ML system. Containerized service logs MLflow artifacts and persists real-time prediction data in MongoDB for full auditability.',
    technologies: ['Docker Compose', 'Flask', 'MLflow', 'MongoDB', 'Python'],
    image: 'https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=800&q=80',
    liveUrl: '#',
    githubUrl: 'https://github.com/ABDmalik6605',
    featured: false,
  },
  {
    title: 'Image Classification – MLOps Pipeline',
    category: 'MLOps',
    description: 'End-to-end MLOps pipeline with MLflow experiment tracking and Model Registry. Integrated DVC with DagsHub for dataset versioning and built a Flask REST API to serve registered models for real-time image inference.',
    technologies: ['MLflow', 'DVC', 'DagsHub', 'Flask', 'Python'],
    image: 'https://images.unsplash.com/photo-1527474305487-b87b222841cc?w=800&q=80',
    liveUrl: '#',
    githubUrl: 'https://github.com/ABDmalik6605',
    featured: false,
  },
  {
    title: 'ExiPal – AI Fitness App for Android',
    category: 'Android',
    description: 'Android app using Google ML Kit and a KNN model for computer vision-based exercise tracking (push-ups and squats). Integrated Firebase for real-time synchronization and DataStore for local state management.',
    technologies: ['Kotlin', 'Google ML Kit', 'KNN', 'Firebase', 'DataStore'],
    image: 'https://images.unsplash.com/photo-1576678927484-cc907957088c?w=800&q=80',
    liveUrl: '#',
    githubUrl: 'https://github.com/ABDmalik6605',
    featured: false,
  },
  {
    title: 'CodeVPN – Network Traffic Interceptor',
    category: 'Android',
    description: 'Custom Android VPN application demonstrating network traffic interception and packet manipulation. Engineered a routing mechanism to selectively intercept Meta app packets and redirect payloads to a centralized server.',
    technologies: ['Kotlin', 'Android VPN API', 'Networking', 'Android Studio'],
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&q=80',
    liveUrl: '#',
    githubUrl: 'https://github.com/ABDmalik6605',
    featured: false,
  },
  {
    title: 'LiPifi – Lost & Found App',
    category: 'Android',
    description: 'Community-driven mobile application using Kotlin and Jetpack Compose for digital reporting and recovery of lost items. Features social networking capabilities to streamline user communication and item tracking.',
    technologies: ['Kotlin', 'Jetpack Compose', 'Firebase', 'Android Studio'],
    image: 'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=800&q=80',
    liveUrl: '#',
    githubUrl: 'https://github.com/ABDmalik6605',
    featured: false,
  },
]

const categories = ['All', 'Full Stack', 'Android', 'AI / ML', 'MLOps']

export default function Projects() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const [selectedCategory, setSelectedCategory] = useState('All')

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === selectedCategory)

  return (
    <section id="projects" className="section-container bg-gradient-to-b from-transparent via-gray-900/20 to-transparent">
      <div ref={ref} className={`${inView ? 'animate-fade-in' : 'opacity-0'}`}>
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-500 to-accent-500 mx-auto mb-8"></div>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            A showcase of my recent work and personal projects demonstrating various skills and technologies
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-lg font-medium transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-gradient-to-r from-primary-600 to-accent-600 text-white shadow-lg'
                  : 'bg-gray-800 text-gray-400 hover:text-gray-200 hover:bg-gray-700'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <div
              key={index}
              className="card-gradient rounded-xl overflow-hidden hover:scale-105 transition-all duration-300 group"
            >
              {/* Project Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent opacity-60"></div>
                {project.featured && (
                  <span className="absolute top-4 right-4 px-3 py-1 bg-accent-600 text-white text-xs font-semibold rounded-full">
                    Featured
                  </span>
                )}
              </div>

              {/* Project Content */}
              <div className="p-6">
                {/* Category Badge */}
                <span className="inline-block px-3 py-1 bg-primary-500/20 text-primary-400 rounded-full text-sm font-medium mb-3">
                  {project.category}
                </span>

                {/* Title */}
                <h3 className="text-xl font-bold text-gray-100 mb-2 group-hover:text-primary-400 transition-colors">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-gray-400 mb-4 line-clamp-3">{project.description}</p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, i) => (
                    <span
                      key={i}
                      className="px-2 py-1 bg-gray-800 text-gray-300 text-xs rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-4 pt-4 border-t border-gray-700">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-primary-400 hover:text-primary-300 transition-colors"
                  >
                    <ExternalLink size={18} />
                    <span className="text-sm font-medium">Live Demo</span>
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-400 hover:text-gray-300 transition-colors"
                  >
                    <Github size={18} />
                    <span className="text-sm font-medium">Code</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View More */}
        <div className="text-center mt-12">
          <a
            href="https://github.com/ABDmalik6605"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline inline-flex items-center gap-2"
          >
            <Code size={20} />
            View More on GitHub
          </a>
        </div>
      </div>
    </section>
  )
}

