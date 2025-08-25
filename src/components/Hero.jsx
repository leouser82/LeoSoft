import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Code, Zap, Shield } from 'lucide-react'

const Hero = () => {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-900 via-primary-800 to-blue-900 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }} />
      </div>

      <div className="container-max section-padding relative z-10">
        <div className="text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <motion.h1 
              className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Transformamos
              <span className="block bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                Ideas en Software
              </span>
            </motion.h1>
            
            <motion.p 
              className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Somos LeoSoft, una software factory especializada en crear soluciones digitales 
              innovadoras que impulsan el crecimiento de tu negocio.
            </motion.p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
          >
            <motion.a
              href="#contacto"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-primary-900 font-bold py-4 px-8 rounded-lg hover:bg-blue-50 transition-all duration-300 flex items-center justify-center group"
            >
              Iniciar Proyecto
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.a>
            <motion.a
              href="#portfolio"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="border-2 border-white text-white font-bold py-4 px-8 rounded-lg hover:bg-white hover:text-primary-900 transition-all duration-300"
            >
              Ver Portfolio
            </motion.a>
          </motion.div>

          {/* Features */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto"
          >
            <div className="flex flex-col items-center text-center">
              <div className="bg-white/10 backdrop-blur-sm p-4 rounded-lg mb-4">
                <Code className="w-8 h-8 text-blue-300" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Código de Calidad</h3>
              <p className="text-blue-200 text-sm">
                Desarrollamos con las mejores prácticas y tecnologías modernas
              </p>
            </div>
            
            <div className="flex flex-col items-center text-center">
              <div className="bg-white/10 backdrop-blur-sm p-4 rounded-lg mb-4">
                <Zap className="w-8 h-8 text-yellow-300" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Entrega Rápida</h3>
              <p className="text-blue-200 text-sm">
                Metodologías ágiles para entregas eficientes y puntuales
              </p>
            </div>
            
            <div className="flex flex-col items-center text-center">
              <div className="bg-white/10 backdrop-blur-sm p-4 rounded-lg mb-4">
                <Shield className="w-8 h-8 text-green-300" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Soporte 24/7</h3>
              <p className="text-blue-200 text-sm">
                Acompañamiento continuo y mantenimiento garantizado
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Animated elements */}
      <div className="absolute top-1/4 left-10 w-2 h-2 bg-blue-400 rounded-full animate-bounce-slow" />
      <div className="absolute top-1/3 right-20 w-3 h-3 bg-cyan-300 rounded-full animate-bounce-slow" style={{ animationDelay: '1s' }} />
      <div className="absolute bottom-1/4 left-1/4 w-1 h-1 bg-white rounded-full animate-bounce-slow" style={{ animationDelay: '2s' }} />
    </section>
  )
}

export default Hero
