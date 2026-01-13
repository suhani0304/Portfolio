import React from 'react'
import { Figma, Palette, Layout, Smartphone, Monitor, Users, Layers, Pen } from 'lucide-react'

const Skills = () => {
  const mainSkills = [
    {
      icon: <Figma size={48} />,
      name: 'Figma',
      description: 'Advanced prototyping, design systems & component libraries',
      level: 95,
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: <Layout size={48} />,
      name: 'Wireframing',
      description: 'Low to high-fidelity designs with rapid iteration',
      level: 90,
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: <Users size={48} />,
      name: 'UX Research',
      description: 'User interviews, testing & data-driven insights',
      level: 88,
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: <Smartphone size={48} />,
      name: 'Prototyping',
      description: 'Interactive flows & micro-interactions',
      level: 92,
      color: 'from-orange-500 to-red-500',
    },
  ]

  const tools = [
    { icon: <Palette size={28} />, name: 'Canva' },
    { icon: <Monitor size={28} />, name: 'Responsive Design' },
    { icon: <Layers size={28} />, name: 'Design Systems' },
    { icon: <Pen size={28} />, name: 'Adobe XD' },
  ]

  return (
    <section name="skills" className="relative w-full min-h-screen bg-gray-900 text-white py-32 overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-5xl sm:text-6xl font-bold mb-6">
            Skills & <span className="text-gradient">Expertise</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full mb-8"></div>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Tools and technologies I use to bring exceptional designs to life
          </p>
        </div>

        {/* Main Skills Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {mainSkills.map((skill, index) => (
            <div
              key={index}
              className="group relative bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-xl p-8 rounded-3xl border border-white/10 hover:border-primary/50 transition-all duration-500 hover:-translate-y-2"
            >
              {/* Glow Effect */}
              <div className={`absolute -inset-1 bg-gradient-to-r ${skill.color} rounded-3xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-500`}></div>
              
              <div className="relative">
                {/* Icon with gradient background */}
                <div className={`inline-flex p-4 bg-gradient-to-br ${skill.color} rounded-2xl mb-6 transform group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500`}>
                  {skill.icon}
                </div>
                
                <h3 className="text-3xl font-bold mb-3">{skill.name}</h3>
                <p className="text-gray-400 mb-6 leading-relaxed">{skill.description}</p>
                
                {/* Skill Level Bar */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm text-gray-500">
                    <span>Proficiency</span>
                    <span>{skill.level}%</span>
                  </div>
                  <div className="h-2 bg-gray-700/50 rounded-full overflow-hidden">
                    <div 
                      className={`h-full bg-gradient-to-r ${skill.color} rounded-full transition-all duration-1000 ease-out`}
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Tools */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {tools.map((tool, index) => (
            <div
              key={index}
              className="group bg-gradient-to-br from-gray-800/30 to-gray-900/30 backdrop-blur-xl p-6 rounded-2xl border border-white/10 hover:border-primary/50 transition-all duration-300 text-center hover:-translate-y-2"
            >
              <div className="text-primary mb-3 flex justify-center transform group-hover:scale-125 transition-transform duration-300">
                {tool.icon}
              </div>
              <p className="text-sm font-medium text-gray-300">{tool.name}</p>
            </div>
          ))}
        </div>

        {/* Design Systems Highlight */}
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-primary via-secondary to-primary rounded-3xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity"></div>
          <div className="relative bg-gradient-to-br from-gray-800/80 to-gray-900/80 backdrop-blur-xl p-12 rounded-3xl border border-white/10 text-center">
            <div className="inline-flex p-4 bg-gradient-to-br from-primary to-secondary rounded-2xl mb-6">
              <Layers size={40} />
            </div>
            <h3 className="text-3xl font-bold mb-4">Design Systems Specialist</h3>
            <p className="text-gray-300 text-lg max-w-3xl mx-auto leading-relaxed">
              I create and maintain comprehensive design systems that ensure consistency 
              across products. This includes component libraries, style guides, and 
              documentation that bridge design and development teams for seamless collaboration.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <span className="px-4 py-2 bg-white/10 rounded-full text-sm">Component Libraries</span>
              <span className="px-4 py-2 bg-white/10 rounded-full text-sm">Style Guides</span>
              <span className="px-4 py-2 bg-white/10 rounded-full text-sm">Documentation</span>
              <span className="px-4 py-2 bg-white/10 rounded-full text-sm">Collaboration</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills