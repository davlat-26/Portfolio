'use client'

import { Code2, Zap, Target, Users } from 'lucide-react'
import { useTranslations } from '@/lib/translations'
import { useLanguage } from '@/lib/language-context'

export default function About() {
  const { language } = useLanguage()
  const t = useTranslations(language)

  const values = [
    {
      icon: Code2,
      title: t.about.cleanCode,
      description: language === 'uz' 
        ? 'Mantiqiy, oson o\'qiladigan va responsive kod yozish meni uchun muhimdir. Best practices-ni doimo qo\'llanman.'
        : language === 'ru'
        ? 'Логичный, легко читаемый и адаптивный код - это для меня важно. Я всегда применяю лучшие практики.'
        : 'Clean, readable, and responsive code is important to me. I always apply best practices.',
    },
    {
      icon: Zap,
      title: t.about.mobileFirst,
      description: language === 'uz'
        ? 'Har bir proyektni mobile-birinchi yondashuv bilan yozaman. 100% responsive dizayn - mening garantiyam.'
        : language === 'ru'
        ? 'Я пишу каждый проект с мобильным приоритетом. 100% адаптивный дизайн - моя гарантия.'
        : 'I write every project with mobile-first approach. 100% responsive design is my guarantee.',
    },
    {
      icon: Target,
      title: t.about.fastLearning,
      description: language === 'uz'
        ? 'Boshlang\'ich dasturchiman, lekin tez o\'rganapin va yangi texnologiyalarga qiziqin. Har kuni rivojlanmoqdaman.'
        : language === 'ru'
        ? 'Я начинающий разработчик, но быстро учусь и увлекаюсь новыми технологиями. Развиваюсь каждый день.'
        : 'I am a beginner developer but I learn quickly and love new technologies. I develop every day.',
    },
    {
      icon: Users,
      title: t.about.clientFocused,
      description: language === 'uz'
        ? 'Client talablarini tushunib, eng yaxshi natijani berish mening maqsadim. Feedback-ga jiddiy qarab ishlayaman.'
        : language === 'ru'
        ? 'Мя цель - понять требования клиента и дать лучший результат. Я серьезно отношусь к обратной связи.'
        : 'My goal is to understand client requirements and deliver the best results. I take feedback seriously.',
    },
  ]

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden -z-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16 animate-slide-up">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
            {t.about.title}
          </h2>
        </div>

        {/* Main Content Grid */}
        <div className="max-w-3xl mx-auto mb-16">
          {/* Text Content */}
          <div className="space-y-6">
            <div className="space-y-4">
              <p className="text-foreground/70 leading-relaxed">
                {t.about.description1}
              </p>
              <p className="text-foreground/70 leading-relaxed">
                {t.about.description2}
              </p>
              <p className="text-foreground/70 leading-relaxed">
                {t.about.description3}
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-4">
              {[
                { number: '1+', label: t.about.experience },
                { number: '8+', label: t.about.projects },
                { number: '100%', label: t.about.responsive },
              ].map((stat, index) => (
                <div
                  key={index}
                  className="p-4 rounded-lg bg-secondary/50 border border-border hover:border-accent/50 transition-all text-center animate-slide-up hover:shadow-lg hover:shadow-accent/20"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="text-2xl font-bold text-accent group-hover:scale-110 transition-transform">{stat.number}</div>
                  <p className="text-sm text-foreground/60">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="space-y-6 mb-16">
          <h3 className="text-2xl font-bold text-foreground text-center">{t.about.values}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <div
                  key={index}
                  className="p-6 rounded-xl bg-secondary/50 border border-border hover:border-accent/50 transition-all duration-300 hover:shadow-lg hover:shadow-accent/20 group animate-slide-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <Icon className="w-10 h-10 text-accent mb-4 group-hover:scale-110 group-hover:rotate-12 transition-transform duration-300" />
                  <h4 className="text-lg font-bold text-foreground mb-2">{value.title}</h4>
                  <p className="text-foreground/60 text-sm">{value.description}</p>
                </div>
              )
            })}
          </div>
        </div>

        {/* Projects Section */}
        <div className="space-y-8">
          <h3 className="text-3xl font-bold text-foreground text-center">{t.about.projects}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'E-Commerce Platform', tech: ['React', 'Next.js', 'Tailwind CSS'], icon: '🛒' },
              { title: 'Task Management App', tech: ['React', 'JavaScript', 'CSS3'], icon: '✓' },
              { title: 'Portfolio Website', tech: ['HTML5', 'CSS3', 'SASS'], icon: '🎨' },
              { title: 'Weather Application', tech: ['React', 'API', 'JavaScript'], icon: '🌤️' },
              { title: 'Social Media Clone', tech: ['React', 'Node.js', 'MongoDB'], icon: '💬' },
              { title: 'Blog Platform', tech: ['Next.js', 'TypeScript', 'Database'], icon: '📝' },
              { title: 'Chat Application', tech: ['Socket.io', 'Node.js', 'React'], icon: '💭' },
              { title: 'Dashboard System', tech: ['React', 'Charts', 'API'], icon: '📊' },
            ].map((project, index) => (
              <div
                key={index}
                className="p-6 rounded-xl bg-secondary/50 border border-border hover:border-accent/50 transition-all duration-300 hover:shadow-lg hover:shadow-accent/20 group cursor-pointer animate-slide-up"
                style={{ animationDelay: `${index * 0.08}s` }}
              >
                <div className="text-4xl mb-3 group-hover:scale-125 group-hover:-rotate-6 transition-transform">{project.icon}</div>
                <h4 className="text-lg font-bold text-foreground mb-2">{project.title}</h4>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-1 rounded text-xs bg-accent/20 text-accent"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
