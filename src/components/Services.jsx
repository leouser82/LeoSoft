import React from 'react'
import { motion } from 'framer-motion'
import { 
  Code, 
  Smartphone, 
  Globe, 
  Database, 
  Cloud, 
  Palette,
  ArrowRight,
  CheckCircle
} from 'lucide-react'

const Services = () => {
  const services = [
    {
      icon: Globe,
      title: "Desarrollo Web",
      description: "Aplicaciones web modernas y responsive con React, Next.js, y tecnologías de vanguardia.",
      features: ["React & Next.js", "Node.js & Express", "APIs RESTful", "Diseño Responsive"],
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: Smartphone,
      title: "Apps Móviles",
      description: "Aplicaciones nativas y multiplataforma para iOS y Android con React Native y Flutter.",
      features: ["React Native", "Flutter", "iOS & Android", "UI/UX Optimizada"],
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: Database,
      title: "Backend & APIs",
      description: "Arquitecturas robustas y escalables con bases de datos optimizadas y APIs seguras.",
      features: ["Node.js & Python", "MongoDB & PostgreSQL", "Microservicios", "Seguridad Avanzada"],
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: Cloud,
      title: "Cloud & DevOps",
      description: "Despliegue en la nube, CI/CD, y infraestructura como código para máximo rendimiento.",
      features: ["AWS & Azure", "Docker & Kubernetes", "CI/CD Pipelines", "Monitoreo 24/7"],
      color: "from-orange-500 to-red-500"
    },
    {
      icon: Palette,
      title: "UI/UX Design",
      description: "Diseños intuitivos y atractivos que mejoran la experiencia del usuario.",
      features: ["Figma & Adobe XD", "Prototipado", "Design Systems", "User Research"],
      color: "from-indigo-500 to-purple-500"
    },
    {
      icon: Code,
      title: "Consultoría Tech",
      description: "Asesoramiento técnico y arquitectural para optimizar tus proyectos existentes.",
      features: ["Code Review", "Arquitectura", "Performance", "Best Practices"],
      color: "from-teal-500 to-blue-500"
    }
  ]

  return (
    <section id="servicios" className="section-padding bg-gray-50">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Nuestros <span className="gradient-text">Servicios</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Ofrecemos soluciones tecnológicas completas para llevar tu negocio al siguiente nivel
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group card-hover"
            >
              <div className={`h-2 bg-gradient-to-r ${service.color}`} />
              
              <div className="p-8">
                <div className={`inline-flex p-3 rounded-lg bg-gradient-to-r ${service.color} mb-6`}>
                  <service.icon className="w-6 h-6 text-white" />
                </div>
                
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {service.title}
                </h3>
                
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {service.description}
                </p>
                
                <ul className="space-y-3 mb-6">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center text-gray-700">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full bg-gray-900 text-white py-3 px-6 rounded-lg font-semibold hover:bg-gray-800 transition-colors duration-300 flex items-center justify-center group"
                >
                  Más Información
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-primary-600 to-blue-600 rounded-2xl p-8 md:p-12 text-white">
            <h3 className="text-3xl md:text-4xl font-bold mb-4">
              ¿Tienes un proyecto en mente?
            </h3>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Conversemos sobre cómo podemos ayudarte a materializarlo
            </p>
            <motion.a
              href="#contacto"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center bg-white text-primary-600 font-bold py-4 px-8 rounded-lg hover:bg-blue-50 transition-all duration-300"
            >
              Contactar Ahora
              <ArrowRight className="ml-2 w-5 h-5" />
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Services
