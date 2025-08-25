import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send,
  CheckCircle,
  Clock,
  MessageSquare,
  AlertCircle
} from 'lucide-react'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    project: '',
    budget: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [submitError, setSubmitError] = useState('')

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitError('')
    
    try {
      // NOTA: Para usar Formspree, primero debes:
      // 1. Crear cuenta en https://formspree.io
      // 2. Crear un formulario con tu email leo.javy34@gmail.com
      // 3. Reemplazar 'TU_FORMSPREE_ID' con tu ID real
      
      const USE_FORMSPREE = true // Formspree configurado y activado
      const formspreeEndpoint = 'https://formspree.io/f/xnnbakya' // Tu endpoint real de Formspree
      
      // Método 1: Intentar con Formspree (solo si está configurado)
      if (USE_FORMSPREE) {
        try {
          // Usar objeto JSON en lugar de FormData para mejor compatibilidad
          const formDataToSend = {
            name: formData.name,
            email: formData.email,
            company: formData.company || 'No especificada',
            project: formData.project,
            budget: formData.budget || 'No especificado',
            message: formData.message,
            _replyto: formData.email,
            _subject: `Nuevo Proyecto: ${formData.project || 'Consulta'}`
          }
          
          console.log('Enviando a Formspree:', formspreeEndpoint)
          console.log('Datos del formulario:', formDataToSend)
          
          const response = await fetch(formspreeEndpoint, {
            method: 'POST',
            body: JSON.stringify(formDataToSend),
            headers: {
              'Accept': 'application/json',
              'Content-Type': 'application/json'
            }
          })
          
          console.log('Respuesta de Formspree:', response.status, response.statusText)
          
          if (response.ok) {
            const responseData = await response.json()
            console.log('Datos de respuesta:', responseData)
            // Éxito con Formspree
            setIsSubmitting(false)
            setIsSubmitted(true)
            setFormData({
              name: '',
              email: '',
              company: '',
              project: '',
              budget: '',
              message: ''
            })
            return
          } else {
            const errorData = await response.text()
            console.error('Error de Formspree:', response.status, errorData)
            throw new Error(`Formspree error: ${response.status}`)
          }
        } catch (formspreeError) {
          console.error('Error con Formspree (método JSON):', formspreeError)
          
          // Intentar con FormData como fallback
          try {
            console.log('Intentando con FormData...')
            const formData2 = new FormData()
            formData2.append('name', formData.name)
            formData2.append('email', formData.email)
            formData2.append('company', formData.company || 'No especificada')
            formData2.append('project', formData.project)
            formData2.append('budget', formData.budget || 'No especificado')
            formData2.append('message', formData.message)
            formData2.append('_replyto', formData.email)
            formData2.append('_subject', `Nuevo Proyecto: ${formData.project || 'Consulta'}`)
            
            const response2 = await fetch(formspreeEndpoint, {
              method: 'POST',
              body: formData2,
              headers: {
                'Accept': 'application/json'
              }
            })
            
            if (response2.ok) {
              console.log('¡Éxito con FormData!')
              setIsSubmitting(false)
              setIsSubmitted(true)
              setFormData({
                name: '',
                email: '',
                company: '',
                project: '',
                budget: '',
                message: ''
              })
              return
            }
          } catch (formDataError) {
            console.error('Error con FormData también:', formDataError)
          }
          
          console.log('Formspree no disponible, usando método alternativo...')
        }
      }
      
      // Método 2: Fallback - Crear mailto mejorado
      const subject = `Nuevo Proyecto: ${formData.project || 'Consulta'}`
      const body = `Hola Leo,

Has recibido un nuevo mensaje de contacto desde tu sitio web:

INFORMACIÓN DEL CLIENTE:
------------------------
Nombre: ${formData.name}
Email: ${formData.email}
Empresa: ${formData.company || 'No especificada'}
Tipo de Proyecto: ${formData.project}
Presupuesto: ${formData.budget || 'No especificado'}

DESCRIPCIÓN DEL PROYECTO:
------------------------
${formData.message}

------------------------
Este mensaje fue enviado desde el formulario de contacto de LeoSoft.
Responde directamente a este email para contactar al cliente.`

      // Intentar diferentes métodos de mailto
      const mailtoLink = `mailto:leo.javy34@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
      
      // Método A: window.location (más compatible)
      try {
        window.location.href = mailtoLink
      } catch (e) {
        // Método B: window.open como fallback
        window.open(mailtoLink, '_blank')
      }
      
      // Mostrar mensaje de éxito después de un momento
      setTimeout(() => {
        setIsSubmitting(false)
        setIsSubmitted(true)
        setFormData({
          name: '',
          email: '',
          company: '',
          project: '',
          budget: '',
          message: ''
        })
      }, 2000)
      
    } catch (error) {
      console.error('Error al enviar el formulario:', error)
      setSubmitError('Hubo un error al enviar el mensaje. Por favor, copia los datos y envíalos directamente a leo.javy34@gmail.com')
      setIsSubmitting(false)
    }
  }

  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      content: "leo.javy34@gmail.com",
      link: "mailto:leo.javy34@gmail.com",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: Phone,
      title: "Teléfono",
      content: "+54 9 11 54696005",
      link: "tel:+5491154696005",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: MapPin,
      title: "Ubicación",
      content: "Buenos Aires, Argentina",
      link: "#",
      color: "from-purple-500 to-pink-500"
    }
  ]

  const projectTypes = [
    "Desarrollo Web",
    "Aplicación Móvil",
    "E-commerce",
    "Sistema de Gestión",
    "API/Backend",
    "Consultoría Tech",
    "Otro"
  ]

  const budgetRanges = [
    "$5,000 - $10,000",
    "$10,000 - $25,000",
    "$25,000 - $50,000",
    "$50,000 - $100,000",
    "$100,000+"
  ]

  if (isSubmitted) {
    return (
      <section id="contacto" className="section-padding bg-gradient-to-br from-primary-900 via-primary-800 to-blue-900">
        <div className="container-max">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl mx-auto text-center text-white"
          >
            <div className="bg-green-500 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-8">
              <CheckCircle className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-4xl font-bold mb-6">¡Mensaje Enviado!</h2>
            <p className="text-xl text-blue-100 mb-8">
              Gracias por contactarnos. Nos pondremos en contacto contigo dentro de las próximas 24 horas.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsSubmitted(false)}
              className="bg-white text-primary-600 font-bold py-3 px-8 rounded-lg hover:bg-blue-50 transition-colors"
            >
              Enviar Otro Mensaje
            </motion.button>
          </motion.div>
        </div>
      </section>
    )
  }

  return (
    <section id="contacto" className="section-padding bg-gradient-to-br from-primary-900 via-primary-800 to-blue-900">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Hablemos de tu <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">Proyecto</span>
          </h2>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Estamos listos para convertir tu idea en realidad. Cuéntanos sobre tu proyecto y te ayudaremos a encontrar la mejor solución.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="lg:col-span-1"
          >
            <h3 className="text-2xl font-bold text-white mb-8">Información de Contacto</h3>
            
            <div className="space-y-6 mb-8">
              {contactInfo.map((info, index) => (
                <motion.a
                  key={info.title}
                  href={info.link}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05 }}
                  className="flex items-center p-4 bg-white/10 backdrop-blur-sm rounded-lg hover:bg-white/20 transition-all duration-300 group"
                >
                  <div className={`p-3 rounded-lg bg-gradient-to-r ${info.color} mr-4`}>
                    <info.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">{info.title}</h4>
                    <p className="text-blue-200 group-hover:text-white transition-colors">{info.content}</p>
                  </div>
                </motion.a>
              ))}
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <div className="flex items-center mb-4">
                <Clock className="w-6 h-6 text-blue-300 mr-3" />
                <h4 className="font-semibold text-white">Horarios de Atención</h4>
              </div>
              <div className="space-y-2 text-blue-200">
                <p>Lunes - Viernes: 9:00 AM - 7:00 PM</p>
                <p>Sábados: 10:00 AM - 2:00 PM</p>
                <p>Domingos: Cerrado</p>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-10">
              <div className="flex items-center mb-8">
                <MessageSquare className="w-8 h-8 text-primary-600 mr-3" />
                <h3 className="text-2xl font-bold text-gray-900">Cuéntanos sobre tu proyecto</h3>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Nombre Completo *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300"
                      placeholder="Tu nombre"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300"
                      placeholder="tu@email.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Empresa
                  </label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300"
                    placeholder="Nombre de tu empresa"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Tipo de Proyecto *
                    </label>
                    <select
                      name="project"
                      value={formData.project}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300"
                    >
                      <option value="">Selecciona un tipo</option>
                      {projectTypes.map((type) => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Presupuesto Estimado
                    </label>
                    <select
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300"
                    >
                      <option value="">Selecciona un rango</option>
                      {budgetRanges.map((range) => (
                        <option key={range} value={range}>{range}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Descripción del Proyecto *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="6"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300 resize-none"
                    placeholder="Cuéntanos más detalles sobre tu proyecto, objetivos, funcionalidades requeridas, etc."
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: isSubmitting ? 1 : 1.05 }}
                  whileTap={{ scale: isSubmitting ? 1 : 0.95 }}
                  className={`w-full py-4 px-8 rounded-lg font-bold text-white transition-all duration-300 flex items-center justify-center ${
                    isSubmitting
                      ? 'bg-gray-400 cursor-not-allowed'
                      : 'bg-gradient-to-r from-primary-600 to-blue-600 hover:from-primary-700 hover:to-blue-700 shadow-lg hover:shadow-xl'
                  }`}
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent mr-3" />
                      Enviando...
                    </>
                  ) : (
                    <>
                      Enviar Mensaje
                      <Send className="ml-2 w-5 h-5" />
                    </>
                  )}
                </motion.button>
              </form>

              {/* Error Message with Manual Copy Option */}
              {submitError && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg"
                >
                  <div className="flex items-center mb-3">
                    <AlertCircle className="w-5 h-5 text-red-500 mr-3 flex-shrink-0" />
                    <p className="text-red-700 text-sm font-medium">{submitError}</p>
                  </div>
                  
                  <div className="bg-white p-4 rounded-lg border text-sm">
                    <p className="font-medium text-gray-900 mb-2">Copia estos datos y envíalos a leo.javy34@gmail.com:</p>
                    <div className="text-gray-700 space-y-1">
                      <p><strong>Nombre:</strong> {formData.name}</p>
                      <p><strong>Email:</strong> {formData.email}</p>
                      <p><strong>Empresa:</strong> {formData.company || 'No especificada'}</p>
                      <p><strong>Proyecto:</strong> {formData.project}</p>
                      <p><strong>Presupuesto:</strong> {formData.budget || 'No especificado'}</p>
                      <p><strong>Descripción:</strong> {formData.message}</p>
                    </div>
                    <button
                      onClick={() => {
                        const textToCopy = `Nombre: ${formData.name}\nEmail: ${formData.email}\nEmpresa: ${formData.company || 'No especificada'}\nProyecto: ${formData.project}\nPresupuesto: ${formData.budget || 'No especificado'}\nDescripción: ${formData.message}`
                        navigator.clipboard.writeText(textToCopy)
                        alert('Datos copiados al portapapeles')
                      }}
                      className="mt-2 px-3 py-1 bg-blue-600 text-white text-xs rounded hover:bg-blue-700 transition-colors"
                    >
                      Copiar al Portapapeles
                    </button>
                  </div>
                </motion.div>
              )}

              <div className="mt-8 p-4 bg-blue-50 rounded-lg">
                <p className="text-sm text-blue-800">
                  <strong>Respuesta garantizada:</strong> Nos comprometemos a responder tu consulta en menos de 24 horas.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact
