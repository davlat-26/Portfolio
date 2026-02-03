'use client'

import { Button } from '@/components/ui/button'
import { ExternalLink, Github } from 'lucide-react'
import Link from 'next/link'

export default function Portfolio() {
  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'React va Next.js bilan yaratilgan to\'liq e-commerce platforma. Responsive dizayn, product filtering, va cart management.',
      tech: ['React', 'Next.js', 'Tailwind CSS', 'JavaScript'],
      image: 'linear-gradient(135deg, from-accent via-primary to-accent)',
      demo: '#',
      repo: 'https://github.com/davlat-26',
    },
    {
      id: 2,
      title: 'Task Management App',
      description: 'Todo va task management ilovasi. Real-time updates, local storage, va beautiful animations bilan.',
      tech: ['React', 'JavaScript', 'CSS3', 'Animations'],
      image: 'linear-gradient(135deg, from-primary via-accent to-primary)',
      demo: '#',
      repo: 'https://github.com/davlat-26',
    },
    {
      id: 3,
      title: 'Portfolio Website',
      description: 'Creative portfolio website - smooth animations, responsive design, va modern UI elements.',
      tech: ['HTML5', 'CSS3', 'SASS', 'JavaScript'],
      image: 'linear-gradient(135deg, from-accent to-primary)',
      demo: '#',
      repo: 'https://github.com/davlat-26',
    },
    {
      id: 4,
      title: 'Weather Application',
      description: 'Real-time ob-havo ilovasi. API integration, location-based services, va detailed weather information.',
      tech: ['React', 'API', 'JavaScript', 'CSS3'],
      image: 'linear-gradient(135deg, from-primary to-accent)',
      demo: '#',
      repo: 'https://github.com/davlat-26',
    },
    {
      id: 5,
      title: 'Social Media Clone',
      description: 'Social media platform - user authentication, post creation, commenting system va notifications.',
      tech: ['React', 'Node.js', 'MongoDB', 'Socket.io'],
      image: 'linear-gradient(135deg, from-accent via-primary to-accent)',
      demo: '#',
      repo: 'https://github.com/davlat-26',
    },
    {
      id: 6,
      title: 'Blog Platform',
      description: 'Blog management platform - articles, comments, categories, va advanced search functionality.',
      tech: ['Next.js', 'TypeScript', 'Database', 'CMS'],
      image: 'linear-gradient(135deg, from-primary via-accent to-primary)',
      demo: '#',
      repo: 'https://github.com/davlat-26',
    },
  ]

  return (
    <section id="portfolio" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      {/* Background Decoration */}
      <div className="absolute inset-0 overflow-hidden -z-10">
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
            Mening{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-primary">
              Proyektlari
            </span>
          </h2>
          <p className="text-foreground/60 text-lg max-w-2xl mx-auto">
            Quyida mening eng oxirgi va eng qiziqarli loyihalarim keltirilgan. Har bir proyekt o\'z iloji boricha yaxshi sifat bilan yaratilgan.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 overflow-hidden">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className="group relative rounded-2xl overflow-hidden bg-secondary/50 border border-border hover:border-accent/50 transition-all duration-300 hover:shadow-lg hover:shadow-accent/20 h-full flex flex-col"
              style={{
                animation: `fadeInUp 0.6s ease-out ${index * 0.12}s both`,
              }}
            >
              {/* Project Image/Gradient */}
              <div
                className="h-48 sm:h-56 bg-gradient-to-br group-hover:scale-105 transition-transform duration-300"
                style={{ backgroundImage: project.image }}
              >
                <div className="w-full h-full bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                  <span className="text-4xl opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    💻
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-foreground mb-2">{project.title}</h3>
                <p className="text-foreground/60 text-sm mb-4 flex-grow">
                  {project.description}
                </p>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded-full bg-accent/20 text-accent text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Buttons */}
                <div className="flex gap-3">
                  <Button
                    size="sm"
                    className="bg-accent hover:bg-accent/90 text-accent-foreground flex-1"
                    asChild
                  >
                    <Link href={project.demo} className="inline-flex items-center justify-center gap-2">
                      <ExternalLink size={16} />
                      Demo
                    </Link>
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="border-border hover:bg-secondary flex-1 bg-transparent"
                    asChild
                  >
                    <Link
                      href={project.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2"
                    >
                      <Github size={16} />
                      Code
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Button
            size="lg"
            className="bg-accent hover:bg-accent/90 text-accent-foreground"
            asChild
          >
            <Link href="https://github.com/davlat-26" target="_blank" rel="noopener noreferrer">
              Barcha Proyektlarni Ko'rish
            </Link>
          </Button>
        </div>
      </div>

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  )
}
