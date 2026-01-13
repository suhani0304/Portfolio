import React from 'react'
import { Github, Linkedin, Mail, Sparkles, ArrowDown } from 'lucide-react'
import { Link } from 'react-scroll'

const Hero = () => {
  return (
    <section
      name="home"
      className="relative min-h-screen flex items-center justify-center px-4 pt-20 overflow-hidden"
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-pulse delay-700"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-primary/10 to-secondary/10 rounded-full blur-3xl"></div>
      </div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAwIDEwIEwgNDAgMTAgTSAxMCAwIEwgMTAgNDAgTSAwIDIwIEwgNDAgMjAgTSAyMCAwIEwgMjAgNDAgTSAwIDMwIEwgNDAgMzAgTSAzMCAwIEwgMzAgNDAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAzKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-40"></div>

      <div className="relative z-10 max-w-6xl mx-auto flex flex-col items-center justify-center h-full text-center">
        {/* Badge */}
        <div className="mb-8 inline-flex items-center gap-2 px-4 py-2 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full text-sm text-gray-300 animate-fade-in">
          <Sparkles size={16} className="text-primary" />
          <span>Available for freelance work</span>
        </div>

        {/* Main Content */}
        <div className="mb-8 animate-fade-in-up">
          <h1 className="text-6xl sm:text-8xl font-bold text-white mb-6 tracking-tight">
            Hi, I'm{' '}
            <span className="relative inline-block">
              <span className="text-gradient">Suhani Desai</span>
              <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary opacity-20 blur-xl"></div>
            </span>
          </h1>
          
          <div className="relative inline-block mb-6">
            <h2 className="text-3xl sm:text-5xl font-semibold text-white/90">
              UI/UX Designer
            </h2>
            <div className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-primary via-secondary to-primary rounded-full"></div>
          </div>
          
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-4 leading-relaxed">
            Crafting beautiful, user-centered digital experiences through{' '}
            <span className="text-primary font-medium">research-driven design</span> principles.
          </p>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            With a Computer Science background, I bridge the gap between design and development.
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-wrap gap-4 mb-16 animate-fade-in-up animation-delay-200">
          <Link to="projects" smooth duration={500}>
            <button className="group px-8 py-4 bg-gradient-to-r from-primary to-secondary text-white rounded-xl font-medium hover:shadow-2xl hover:shadow-primary/50 transition-all duration-300 hover:-translate-y-1">
              <span className="flex items-center gap-2">
                View My Work
                <ArrowDown size={20} className="group-hover:translate-y-1 transition-transform" />
              </span>
            </button>
          </Link>
          <Link to="contact" smooth duration={500}>
            <button className="px-8 py-4 bg-white/5 backdrop-blur-sm border-2 border-white/20 text-white rounded-xl font-medium hover:bg-white/10 hover:border-primary/50 transition-all duration-300 hover:-translate-y-1">
              Let's Talk
            </button>
          </Link>
        </div>

        {/* Social Links */}
        <div className="flex gap-6 animate-fade-in-up animation-delay-400">
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="group p-4 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl text-gray-400 hover:text-white hover:border-primary/50 transition-all duration-300 hover:-translate-y-1"
          >
            <Github size={24} />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noreferrer"
            className="group p-4 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl text-gray-400 hover:text-white hover:border-primary/50 transition-all duration-300 hover:-translate-y-1"
          >
            <Linkedin size={24} />
          </a>
          <a
            href="mailto:suhanidesai3604@gmail.com"
            className="group p-4 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl text-gray-400 hover:text-white hover:border-primary/50 transition-all duration-300 hover:-translate-y-1"
          >
            <Mail size={24} />
          </a>
        </div>

        {/* Scroll Indicator */}
        <Link to="about" smooth duration={500}>
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce cursor-pointer">
            <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
              <div className="w-1 h-2 bg-white/60 rounded-full"></div>
            </div>
          </div>
        </Link>
      </div>
    </section>
  )
}

export default Hero