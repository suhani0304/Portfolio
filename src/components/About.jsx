import React from 'react'
import { Code2, Lightbulb, Palette, Users } from 'lucide-react'

const About = () => {
  const highlights = [
    {
      icon: <Palette size={32} />,
      title: 'Design Excellence',
      description: 'Creating intuitive interfaces that users love',
    },
    {
      icon: <Code2 size={32} />,
      title: 'Technical Background',
      description: 'Computer Science expertise meets design thinking',
    },
    {
      icon: <Users size={32} />,
      title: 'User-Centered',
      description: 'Research-driven approach to problem solving',
    },
    {
      icon: <Lightbulb size={32} />,
      title: 'Innovation',
      description: 'Bridging creativity with functionality',
    },
  ]

  return (
    <section
      name="about"
      className="relative w-full min-h-screen bg-gradient-to-b from-dark via-gray-900 to-dark text-white py-32"
    >
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-5xl sm:text-6xl font-bold mb-6">
            About <span className="text-gradient">Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full mb-8"></div>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Passionate about creating meaningful digital experiences that make a difference
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          {/* Left Column - Main Description */}
          <div className="space-y-8">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-500"></div>
              <div className="relative bg-gray-800/50 backdrop-blur-xl p-8 rounded-2xl border border-white/10">
                <h3 className="text-3xl font-bold mb-4 text-gradient">Who I Am</h3>
                <p className="text-gray-300 text-lg leading-relaxed">
                  I'm a UI/UX Designer with a Computer Science background, specializing in 
                  creating clean, user-centered digital experiences. I believe great design 
                  is invisible—it just works.
                </p>
              </div>
            </div>

            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-secondary to-primary rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-500"></div>
              <div className="relative bg-gray-800/50 backdrop-blur-xl p-8 rounded-2xl border border-white/10">
                <h3 className="text-3xl font-bold mb-4 text-gradient">My Approach</h3>
                <p className="text-gray-300 text-lg leading-relaxed">
                  Every project starts with understanding user needs through research and 
                  empathy. I transform insights into wireframes, prototypes, and polished 
                  interfaces that deliver exceptional experiences.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column - Highlights Grid */}
          <div className="grid grid-cols-2 gap-6">
            {highlights.map((item, index) => (
              <div
                key={index}
                className="group relative bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-xl p-6 rounded-2xl border border-white/10 hover:border-primary/50 transition-all duration-300 hover:-translate-y-2"
              >
                <div className="text-primary mb-4 transform group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </div>
                <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
                
                {/* Decorative gradient */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-primary/20 to-transparent rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
            ))}
          </div>
        </div> 
      </div>
    </section>
  )
}

export default About