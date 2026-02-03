'use client'

export default function Skills() {
  const skills = [
    {
      category: 'Frontend',
      icon: '🎨',
      items: ['HTML5', 'CSS3', 'SASS/SCSS', 'JavaScript', 'React', 'Next.js', 'Tailwind CSS'],
      color: 'from-accent to-primary',
    },
    {
      category: 'Backend',
      icon: '⚙️',
      items: ['Node.js', 'Express', 'RESTful API', 'Database Design'],
      color: 'from-primary to-accent',
    },
    {
      category: 'Tools & DevOps',
      icon: '🛠️',
      items: ['Git & GitHub', 'VS Code', 'Vercel', 'npm/yarn', 'Command Line'],
      color: 'from-accent to-primary',
    },
    {
      category: 'Dizayn',
      icon: '✨',
      items: ['Responsive Design', 'UI/UX', 'Animation', 'Performance Optimization'],
      color: 'from-primary to-accent',
    },
  ]

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="absolute inset-0 overflow-hidden -z-10">
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
            Mening{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-primary">
              Bilimlarim
            </span>
          </h2>
          <p className="text-foreground/60 text-lg max-w-2xl mx-auto">
            Web development-ning barcha jihatlarida tabiiy bo'lgan texnologiya va vositalarni bilaman
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl bg-secondary/50 border border-border p-8 hover:border-accent/50 transition-all duration-300 hover:shadow-lg hover:shadow-accent/20 hover:bg-secondary/70"
            >
              {/* Background Gradient */}
              <div className={`absolute inset-0 opacity-0 group-hover:opacity-10 bg-gradient-to-br ${skill.color} transition-opacity duration-300`} />

              {/* Content */}
              <div className="relative z-10 space-y-6">
                {/* Header */}
                <div className="flex items-center gap-4">
                  <div className="text-4xl">{skill.icon}</div>
                  <h3 className="text-2xl font-bold text-foreground">{skill.category}</h3>
                </div>

                {/* Skills List */}
                <div className="flex flex-wrap gap-3">
                  {skill.items.map((item, idx) => (
                    <div
                      key={idx}
                      className="px-4 py-2 rounded-full bg-background/50 border border-border/50 text-foreground/80 text-sm font-medium hover:border-accent/50 hover:bg-accent/10 transition-all duration-300"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              {/* Border Animation on Hover */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            </div>
          ))}
        </div>

        {/* Experience Level */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { label: '2+ yil', desc: 'Web Development' },
            { label: '15+', desc: 'Yakunlangan Proyekt' },
            { label: '100%', desc: 'Client Satisfaction' },
          ].map((stat, index) => (
            <div
              key={index}
              className="text-center p-6 rounded-xl bg-secondary/30 border border-border hover:bg-secondary/50 transition-colors duration-300"
            >
              <div className="text-3xl sm:text-4xl font-bold text-accent mb-2">
                {stat.label}
              </div>
              <p className="text-foreground/60">{stat.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
