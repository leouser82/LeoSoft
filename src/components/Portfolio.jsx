import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  ExternalLink, 
  Github, 
  Smartphone, 
  Globe, 
  Database,
  Filter
} from 'lucide-react'

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState('all')

  const projects = [
    {
      id: 1,
      title: "E-commerce Platform",
      description: "Plataforma de comercio electrónico completa con panel de administración, pasarela de pagos y sistema de inventario.",
      image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='200' viewBox='0 0 400 200'%3E%3Crect width='400' height='200' fill='%23f3f4f6'/%3E%3Ctext x='200' y='100' font-family='Arial' font-size='16' fill='%236b7280' text-anchor='middle' dy='0.3em'%3EE-commerce Platform%3C/text%3E%3C/svg%3E",
      category: "web",
      technologies: ["React", "Node.js", "MongoDB", "Stripe"],
      link: "#",
      github: "#"
    },
    {
      id: 2,
      title: "FinTech Mobile App",
      description: "Aplicación móvil para gestión financiera personal con análisis de gastos y presupuestos inteligentes.",
      image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='200' viewBox='0 0 400 200'%3E%3Crect width='400' height='200' fill='%23dbeafe'/%3E%3Ctext x='200' y='100' font-family='Arial' font-size='16' fill='%232563eb' text-anchor='middle' dy='0.3em'%3EFinTech Mobile App%3C/text%3E%3C/svg%3E",
      category: "mobile",
      technologies: ["React Native", "Firebase", "Chart.js", "Redux"],
      link: "#",
      github: "#"
    },
    {
      id: 3,
      title: "Healthcare Management System",
      description: "Sistema integral para gestión hospitalaria con módulos de pacientes, citas, historiales médicos y facturación.",
      image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='200' viewBox='0 0 400 200'%3E%3Crect width='400' height='200' fill='%23dcfce7'/%3E%3Ctext x='200' y='100' font-family='Arial' font-size='16' fill='%2316a34a' text-anchor='middle' dy='0.3em'%3EHealthcare System%3C/text%3E%3C/svg%3E",
      category: "web",
      technologies: ["Next.js", "PostgreSQL", "Prisma", "TypeScript"],
      link: "#",
      github: "#"
    },
    {
      id: 4,
      title: "IoT Dashboard",
      description: "Dashboard para monitoreo en tiempo real de dispositivos IoT con alertas automáticas y análisis predictivo.",
      image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='200' viewBox='0 0 400 200'%3E%3Crect width='400' height='200' fill='%23fef3c7'/%3E%3Ctext x='200' y='100' font-family='Arial' font-size='16' fill='%23d97706' text-anchor='middle' dy='0.3em'%3EIoT Dashboard%3C/text%3E%3C/svg%3E",
      category: "dashboard",
      technologies: ["Vue.js", "Python", "InfluxDB", "WebSocket"],
      link: "#",
      github: "#"
    },
    {
      id: 5,
      title: "Social Media App",
      description: "Red social para profesionales con funciones de networking, mensajería y compartir contenido especializado.",
      image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='200' viewBox='0 0 400 200'%3E%3Crect width='400' height='200' fill='%23fce7f3'/%3E%3Ctext x='200' y='100' font-family='Arial' font-size='16' fill='%23be185d' text-anchor='middle' dy='0.3em'%3ESocial Media App%3C/text%3E%3C/svg%3E",
      category: "mobile",
      technologies: ["Flutter", "Firebase", "GraphQL", "Node.js"],
      link: "#",
      github: "#"
    },
    {
      id: 6,
      title: "AI-Powered CRM",
      description: "Sistema CRM con inteligencia artificial para predicción de ventas y automatización de marketing.",
      image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='200' viewBox='0 0 400 200'%3E%3Crect width='400' height='200' fill='%23f0f4ff'/%3E%3Ctext x='200' y='100' font-family='Arial' font-size='16' fill='%234338ca' text-anchor='middle' dy='0.3em'%3EAI-Powered CRM%3C/text%3E%3C/svg%3E",
      category: "web",
      technologies: ["React", "Python", "TensorFlow", "AWS"],
      link: "#",
      github: "#"
    }
  ]

  const filters = [
    { id: 'all', label: 'Todos', icon: Filter },
    { id: 'web', label: 'Web Apps', icon: Globe },
    { id: 'mobile', label: 'Mobile Apps', icon: Smartphone },
    { id: 'dashboard', label: 'Dashboards', icon: Database }
  ]

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter)

  return (
    <section id="portfolio" className="section-padding bg-gray-50">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Nuestro <span className="gradient-text">Portfolio</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explora algunos de nuestros proyectos más destacados y descubre cómo hemos ayudado a nuestros clientes
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {filters.map((filter) => (
            <motion.button
              key={filter.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveFilter(filter.id)}
              className={`flex items-center px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                activeFilter === filter.id
                  ? 'bg-primary-600 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-primary-50 hover:text-primary-600 shadow-md'
              }`}
            >
              <filter.icon className="w-4 h-4 mr-2" />
              {filter.label}
            </motion.button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl shadow-lg overflow-hidden card-hover group"
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="flex gap-2">
                    <motion.a
                      href={project.link}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="bg-white/90 text-gray-900 p-2 rounded-lg hover:bg-white transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </motion.a>
                    <motion.a
                      href={project.github}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="bg-white/90 text-gray-900 p-2 rounded-lg hover:bg-white transition-colors"
                    >
                      <Github className="w-4 h-4" />
                    </motion.a>
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {project.title}
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-primary-100 text-primary-700 text-xs font-medium rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-500 capitalize">
                    {project.category}
                  </span>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="text-primary-600 font-medium hover:text-primary-700 transition-colors"
                  >
                    Ver Detalles →
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              ¿Listo para tu próximo proyecto?
            </h3>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Trabajemos juntos para crear la solución perfecta para tu negocio
            </p>
            <motion.a
              href="#contacto"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary inline-flex items-center"
            >
              Iniciar Proyecto
              <ExternalLink className="ml-2 w-5 h-5" />
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Portfolio
