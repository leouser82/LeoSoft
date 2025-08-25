import React from 'react'
import { motion } from 'framer-motion'
import { 
  Users, 
  Award, 
  Clock, 
  Target,
  TrendingUp,
  Heart
} from 'lucide-react'

const About = () => {
  const stats = [
    {
      icon: Users,
      number: "50+",
      label: "Proyectos Completados",
      color: "text-blue-600"
    },
    {
      icon: Award,
      number: "5+",
      label: "Años de Experiencia",
      color: "text-green-600"
    },
    {
      icon: Clock,
      number: "24/7",
      label: "Soporte Técnico",
      color: "text-purple-600"
    },
    {
      icon: Target,
      number: "100%",
      label: "Satisfacción Cliente",
      color: "text-orange-600"
    }
  ]

  const values = [
    {
      icon: TrendingUp,
      title: "Innovación Constante",
      description: "Nos mantenemos al día con las últimas tecnologías y tendencias del mercado para ofrecer soluciones de vanguardia."
    },
    {
      icon: Users,
      title: "Trabajo en Equipo",
      description: "Creemos en la colaboración y el trabajo conjunto con nuestros clientes para lograr los mejores resultados."
    },
    {
      icon: Heart,
      title: "Pasión por el Código",
      description: "Cada línea de código que escribimos está impulsada por nuestra pasión por crear software excepcional."
    }
  ]

  return (
    <section id="nosotros" className="section-padding bg-white">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Sobre <span className="gradient-text">LeoSoft</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Somos una software factory comprometida con la excelencia y la innovación
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-bold text-gray-900 mb-6">
              Transformamos ideas en realidad digital
            </h3>
            <div className="space-y-6 text-gray-600">
              <p className="text-lg leading-relaxed">
                En LeoSoft, nos especializamos en crear soluciones de software personalizadas 
                que impulsan el crecimiento empresarial. Nuestro equipo de desarrolladores 
                expertos combina creatividad técnica con un profundo entendimiento del negocio.
              </p>
              <p className="text-lg leading-relaxed">
                Desde startups hasta empresas consolidadas, hemos ayudado a organizaciones 
                de diversos sectores a digitalizar sus procesos y alcanzar sus objetivos 
                tecnológicos con soluciones robustas y escalables.
              </p>
              <p className="text-lg leading-relaxed">
                Nuestro enfoque se basa en la comunicación constante, la transparencia en 
                cada etapa del proyecto y la entrega de resultados que superan las expectativas.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="bg-gradient-to-br from-primary-600 to-blue-600 rounded-2xl p-8 text-white">
              <h4 className="text-2xl font-bold mb-6">Nuestra Misión</h4>
              <p className="text-lg text-blue-100 leading-relaxed mb-6">
                Empoderar a las empresas con tecnología de vanguardia, 
                creando soluciones de software que no solo resuelven problemas, 
                sino que abren nuevas oportunidades de crecimiento y innovación.
              </p>
              <div className="bg-white/10 rounded-lg p-4">
                <p className="text-blue-100 font-medium">
                  "El código es poesía, y cada proyecto es una obra maestra en construcción."
                </p>
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-yellow-400 rounded-full opacity-20 animate-bounce-slow" />
            <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-green-400 rounded-full opacity-20 animate-bounce-slow" style={{ animationDelay: '1s' }} />
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className={`inline-flex p-4 rounded-full bg-gray-100 mb-4 ${stat.color}`}>
                <stat.icon className="w-8 h-8" />
              </div>
              <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                {stat.number}
              </div>
              <div className="text-gray-600 font-medium">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Values */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Nuestros Valores
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="text-center group"
              >
                <div className="inline-flex p-6 rounded-full bg-gradient-to-br from-primary-100 to-blue-100 mb-6 group-hover:from-primary-200 group-hover:to-blue-200 transition-all duration-300">
                  <value.icon className="w-8 h-8 text-primary-600" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-4">
                  {value.title}
                </h4>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About
