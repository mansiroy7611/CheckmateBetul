import React from 'react'
import { BookOpen, Users, MessageCircle, Globe, Award, Trophy, Target, Heart } from 'lucide-react'

const ServicesPage = () => {
  const services = [
    {
      icon: BookOpen,
      title: "Online Mentorships",
      description: "Virtual coaching sessions with expert chess instructors accessible from anywhere",
      features: [
        "One-on-one coaching sessions",
        "Group training workshops",
        "Interactive chess puzzles",
        "Progress tracking and feedback"
      ],
      color: "primary"
    },
    {
      icon: Users,
      title: "In-Person Training",
      description: "Local workshops and training sessions in partnership with schools",
      features: [
        "School-based chess clubs",
        "Regular training sessions",
        "Equipment provision",
        "Local tournament organization"
      ],
      color: "secondary"
    },
    {
      icon: MessageCircle,
      title: "WhatsApp Community",
      description: "Supportive community network for continuous learning and encouragement",
      features: [
        "Daily chess tips and puzzles",
        "Peer support and encouragement",
        "Tournament announcements",
        "Resource sharing"
      ],
      color: "green"
    },
    {
      icon: Globe,
      title: "Multilingual Curriculum",
      description: "Chess education available in multiple languages to ensure accessibility",
      features: [
        "Hindi and English instruction",
        "Local language support",
        "Cultural adaptation",
        "Inclusive learning materials"
      ],
      color: "purple"
    }
  ]

  const benefits = [
    {
      icon: Target,
      title: "Improved Logical Reasoning",
      description: "Girls trained in chess score 25% higher in logical reasoning tests",
      stat: "25% Higher"
    },
    {
      icon: Trophy,
      title: "Enhanced Decision Making",
      description: "22% improvement in financial decision-making capabilities",
      stat: "22% Better"
    },
    {
      icon: Users,
      title: "Increased Engagement",
      description: "Boost participation in extracurricular activities",
      stat: "100% Free"
    },
    {
      icon: Award,
      title: "Media Recognition",
      description: "Schools gain recognition through newspapers and social media",
      stat: "Media Coverage"
    }
  ]

  const partners = [
    {
      name: "Little Flower Sr. Convent School",
      location: "Betul, Madhya Pradesh",
      description: "Our first partner school, providing chess education to over 50 girls",
      image: "https://images.unsplash.com/photo-1562774053-701939374585?w=400&h=300&fit=crop"
    },
    {
      name: "Satpuda Valley Public School",
      location: "Betul, Madhya Pradesh", 
      description: "Expanding our reach with comprehensive chess programs",
      image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400&h=300&fit=crop"
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-secondary-500 text-white section-padding">
        <div className="container-custom text-center">
          <h1 className="text-3xl sm:text-4xl font-bold mb-6" data-aos="fade-up">
            Our Services
          </h1>
          <p className="text-lg max-w-3xl mx-auto opacity-90" data-aos="fade-up" data-aos-delay="200">
            Comprehensive chess education programs designed specifically for rural girls, combining online and offline learning with community support.
          </p>
        </div>
      </section>

      {/* Services Overview */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-12" data-aos="fade-up">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
              How Our Program Works
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              A multi-faceted approach to chess education that ensures accessibility and effectiveness
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div key={index} className="card" data-aos="fade-up" data-aos-delay={index * 100}>
                <div className="flex items-start space-x-4">
                  <div className={`bg-${service.color}-100 rounded-full w-16 h-16 flex items-center justify-center flex-shrink-0`}>
                    <service.icon className={`h-8 w-8 text-${service.color}-600`} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">{service.title}</h3>
                    <p className="text-gray-600 mb-4">{service.description}</p>
                    <ul className="space-y-2">
                      {service.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center text-gray-700">
                          <div className={`w-2 h-2 bg-${service.color}-600 rounded-full mr-3`}></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits for Schools */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12" data-aos="fade-up">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
              Benefits for Your School
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Join our program and unlock numerous benefits for your students and institution
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center" data-aos="fade-up" data-aos-delay={index * 100}>
                <div className="bg-white rounded-xl shadow-lg p-6 h-full">
                  <div className="bg-primary-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                    <benefit.icon className="h-10 w-10 text-primary-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">{benefit.title}</h3>
                  <p className="text-gray-600 mb-4">{benefit.description}</p>
                  <div className="bg-primary-50 rounded-lg p-3">
                    <p className="text-lg font-bold text-primary-800">{benefit.stat}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* School Partners */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-12" data-aos="fade-up">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
              School Partnerships
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Highlighting our successful collaborations with schools in Betul
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {partners.map((partner, index) => (
              <div key={index} className="card" data-aos="fade-up" data-aos-delay={index * 100}>
                <div className="aspect-video rounded-lg overflow-hidden mb-6">
                  <img
                    src={partner.image}
                    alt={partner.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{partner.name}</h3>
                <p className="text-primary-600 font-medium mb-3">{partner.location}</p>
                <p className="text-gray-700">{partner.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="section-padding bg-gradient-to-r from-primary-600 to-secondary-500 text-white">
        <div className="container-custom text-center">
          <div data-aos="fade-up">
            <h2 className="text-2xl sm:text-3xl font-bold mb-6">
              Ready to Join Our Program?
            </h2>
            <p className="text-lg mb-8 max-w-3xl mx-auto opacity-90">
              Partner with us to bring chess education to your school and empower the next generation of female leaders.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLSchvOxnVVmVOuLP1nTyniS_EomVSSFKKgGWbiewkhfJ5sDnbQ/viewform"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-colors duration-200 shadow-lg hover:shadow-xl inline-flex items-center justify-center space-x-2"
              >
                <span>Register Your School</span>
                <Heart className="h-5 w-5" />
              </a>
              <a
                href="mailto:checkmatebetul@gmail.com"
                className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-semibold py-3 px-8 rounded-lg transition-all duration-200 inline-flex items-center justify-center space-x-2"
              >
                <span>Contact Us</span>
                <MessageCircle className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ServicesPage
