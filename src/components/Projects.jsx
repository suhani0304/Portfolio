import React from 'react'
import { ExternalLink, Figma, ArrowRight } from 'lucide-react'

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: 'IRCTC App Redesign',
      description:
        'Redesigned the IRCTC mobile app to improve usability, navigation clarity, and booking flow efficiency. Delivered wireframes, high-fidelity UI, and interactive prototypes using Figma.',
      tags: ['Mobile Design', 'UX Research', 'Prototyping'],
      color: 'from-blue-500 to-cyan-400',
      link: 'https://www.figma.com/design/VFpZl7RyfAttw5I73i21Al/IRCT-main-project--Copy-?node-id=0-1&t=zaV3EYWE6NUoF1Kl-1',
      linkText: 'View Figma Design',
      stats: [
        { label: 'User Flow', value: '40% Faster' },
        { label: 'Satisfaction', value: '95%' },
      ],
    },
    {
      id: 2,
      title: 'QuizLab – AI Quiz Generator',
      description:
        'Designed intuitive dashboards and user flows for an AI-powered quiz generation platform, focusing on minimal UI, fast interaction, and clarity during AI processing.',
      tags: ['Web Design', 'AI/ML', 'Dashboard'],
      color: 'from-purple-500 to-pink-400',
      link: 'https://quizlab-gamma.vercel.app/',
      linkText: 'View Live Project',
      stats: [
        { label: 'Load Time', value: '<2s' },
        { label: 'Engagement', value: '+80%' },
      ],
    },
  ]

  return (
    <section
      name="projects"
      className="relative w-full min-h-screen bg-gradient-to-b from-dark via-gray-900 to-dark text-white py-32 overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-5xl sm:text-6xl font-bold mb-6">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full mb-8"></div>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Real-world projects showcasing user-centered design and innovative solutions
          </p>
        </div>

        {/* Projects Grid */}
        <div className="space-y-20">
          {projects.map(({ id, title, description, tags, color, link, linkText, stats }) => (
            <div
              key={id}
              className="group relative"
            >
              {/* Glow Effect */}
              <div className={`absolute -inset-1 bg-gradient-to-r ${color} rounded-3xl blur-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-500`}></div>
              
              <div className="relative grid lg:grid-cols-2 gap-8 bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-xl rounded-3xl overflow-hidden border border-white/10 group-hover:border-primary/30 transition-all duration-500">
                {/* Image/Visual Section */}
                <div className="relative h-[400px] lg:h-auto overflow-hidden">
                  <div className={`absolute inset-0 bg-gradient-to-br ${color} opacity-80`}></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Figma size={120} className="text-white/30" />
                  </div>
                  {/* Overlay Pattern */}
                  <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAwIDEwIEwgNDAgMTAgTSAxMCAwIEwgMTAgNDAgTSAwIDIwIEwgNDAgMjAgTSAyMCAwIEwgMjAgNDAgTSAwIDMwIEwgNDAgMzAgTSAzMCAwIEwgMzAgNDAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAzKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-20"></div>
                  
                  {/* Floating Badge */}
                  <div className="absolute top-6 left-6 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full text-sm font-medium border border-white/20">
                    Case Study #{id}
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-10 flex flex-col justify-between">
                  <div>
                    <h3 className="text-4xl font-bold mb-4 group-hover:text-gradient transition-all duration-300">
                      {title}
                    </h3>
                    <p className="text-gray-300 text-lg mb-6 leading-relaxed">
                      {description}
                    </p>
                    
                    {/* Tags */}
                    <div className="flex flex-wrap gap-3 mb-8">
                      {tags.map((tag, index) => (
                        <span
                          key={index}
                          className={`px-4 py-2 bg-gradient-to-r ${color} bg-opacity-20 rounded-full text-sm font-medium backdrop-blur-sm border border-white/10`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-2 gap-6 mb-8">
                      {stats.map((stat, index) => (
                        <div key={index} className="bg-white/5 backdrop-blur-sm p-4 rounded-xl border border-white/10">
                          <div className="text-2xl font-bold text-gradient mb-1">{stat.value}</div>
                          <div className="text-sm text-gray-400">{stat.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* CTA Button */}
                  <a
                    href={link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group/btn inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r ${color} text-white rounded-xl font-medium hover:shadow-2xl hover:shadow-primary/50 transition-all duration-300 hover:-translate-y-1 w-fit`}
                  >
                    <span>{linkText}</span>
                    <ArrowRight size={20} className="group-hover/btn:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-24 text-center">
          <div className="relative inline-block">
            <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary rounded-2xl blur-xl opacity-50"></div>
            <div className="relative bg-gray-800/80 backdrop-blur-xl p-12 rounded-2xl border border-white/10">
              <h3 className="text-3xl font-bold mb-4">Want to see more?</h3>
              <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
                I'm always working on exciting new projects. Let's connect and discuss how I can help bring your ideas to life.
              </p>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-primary to-secondary text-white rounded-xl font-medium hover:shadow-2xl hover:shadow-primary/50 transition-all duration-300 hover:-translate-y-1"
              >
                Get in Touch
                <ArrowRight size={20} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Projects