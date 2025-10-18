import React from 'react'
import { Mail, Phone, MapPin, Clock, Send, MessageCircle, Instagram, Music } from 'lucide-react'

const ContactPage = () => {
  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      details: "checkmatebetul@gmail.com",
      description: "Send us an email anytime"
    },
    {
      icon: Instagram,
      title: "Instagram",
      details: "@checkmatebetul",
      description: "Follow us for updates"
    },
    {
      icon: Music,
      title: "Spotify",
      details: "Checkmate Betul",
      description: "Listen to our podcast"
    },
    {
      icon: MapPin,
      title: "Location",
      details: "Betul, Madhya Pradesh",
      description: "Serving rural communities"
    }
  ]

  const faqs = [
    {
      question: "How can my school join the program?",
      answer: "Schools can join by filling out our registration form or contacting us directly. We'll work with you to set up chess education programs tailored to your students' needs."
    },
    {
      question: "Is the program really free?",
      answer: "Yes, all our chess education programs are completely free for participating schools and students. We believe in making quality education accessible to all."
    },
    {
      question: "What age groups do you work with?",
      answer: "We primarily work with girls aged 8-18, focusing on middle and high school students. However, we can adapt our programs for different age groups based on school needs."
    },
    {
      question: "Do you provide chess equipment?",
      answer: "Yes, we provide chess sets, boards, and learning materials to participating schools. We also offer digital resources for online learning."
    },
    {
      question: "How often are the training sessions?",
      answer: "Training frequency depends on the school's schedule and needs. We typically offer weekly sessions, but can adjust based on availability and requirements."
    },
    {
      question: "Can parents get involved?",
      answer: "Absolutely! We encourage parent involvement and offer resources for families to support their daughters' chess learning journey at home."
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-secondary-500 text-white section-padding">
        <div className="container-custom text-center">
          <h1 className="text-3xl sm:text-4xl font-bold mb-6" data-aos="fade-up">
            Contact Us
          </h1>
          <p className="text-lg max-w-3xl mx-auto opacity-90" data-aos="fade-up" data-aos-delay="200">
            Get in touch with us to learn more about our programs, ask questions, or join our mission to empower rural girls through chess.
          </p>
        </div>
      </section>

      {/* Contact Information */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-12" data-aos="fade-up">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
              Get In Touch
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              We'd love to hear from you. Choose your preferred way to connect with us.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactInfo.map((info, index) => (
              <div key={index} className="card text-center" data-aos="fade-up" data-aos-delay={index * 100}>
                <div className="bg-primary-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <info.icon className="h-8 w-8 text-primary-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{info.title}</h3>
                <p className="text-primary-600 font-medium mb-2">{info.details}</p>
                <p className="text-gray-600 text-sm">{info.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div data-aos="fade-right">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Send us a Message</h2>
              <p className="text-gray-700 mb-8">
                Have questions about our programs? Want to partner with us? Or just want to say hello? 
                We'd love to hear from you!
              </p>
              
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">
                      First Name
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      placeholder="Your first name"
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">
                      Last Name
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      placeholder="Your last name"
                    />
                  </div>
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="your.email@example.com"
                  />
                </div>
                
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                    Subject
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  >
                    <option value="">Select a subject</option>
                    <option value="school-partnership">School Partnership</option>
                    <option value="student-registration">Student Registration</option>
                    <option value="volunteer">Volunteer Opportunities</option>
                    <option value="media-inquiry">Media Inquiry</option>
                    <option value="general">General Question</option>
                  </select>
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="Tell us more about your inquiry..."
                  ></textarea>
                </div>
                
                <button
                  type="submit"
                  className="btn-primary w-full inline-flex items-center justify-center space-x-2"
                >
                  <Send className="h-5 w-5" />
                  <span>Send Message</span>
                </button>
              </form>
            </div>

            <div data-aos="fade-left">
              <div className="card">
                <h3 className="text-xl font-bold text-gray-900 mb-6">Quick Links</h3>
                
                <div className="space-y-4">
                  <a
                    href="https://docs.google.com/forms/d/e/1FAIpQLSchvOxnVVmVOuLP1nTyniS_EomVSSFKKgGWbiewkhfJ5sDnbQ/viewform"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block p-4 bg-primary-50 rounded-lg hover:bg-primary-100 transition-colors"
                  >
                    <div className="flex items-center space-x-3">
                      <MessageCircle className="h-6 w-6 text-primary-600" />
                      <div>
                        <h4 className="font-semibold text-gray-900">Join Our Program</h4>
                        <p className="text-sm text-gray-600">Register your school or student</p>
                      </div>
                    </div>
                  </a>
                  
                  <a
                    href="https://docs.google.com/forms/d/e/1FAIpQLSee63kS1pJL8F1ag1GcmKT___SAnL3CXKsUV33TKvZIOTZ2gQ/viewform"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block p-4 bg-secondary-50 rounded-lg hover:bg-secondary-100 transition-colors"
                  >
                    <div className="flex items-center space-x-3">
                      <Clock className="h-6 w-6 text-secondary-600" />
                      <div>
                        <h4 className="font-semibold text-gray-900">Meet the Team</h4>
                        <p className="text-sm text-gray-600">Learn about our team members</p>
                      </div>
                    </div>
                  </a>
                </div>
                
                <div className="mt-8 p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-semibold text-gray-900 mb-2">Response Time</h4>
                  <p className="text-sm text-gray-600">
                    We typically respond to inquiries within 24-48 hours. For urgent matters, 
                    please email us directly at checkmatebetul@gmail.com
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-12" data-aos="fade-up">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Find answers to common questions about our programs and services
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-6">
              {faqs.map((faq, index) => (
                <div key={index} className="card" data-aos="fade-up" data-aos-delay={index * 100}>
                  <h3 className="text-base font-semibold text-gray-900 mb-3">{faq.question}</h3>
                  <p className="text-gray-700">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ContactPage
