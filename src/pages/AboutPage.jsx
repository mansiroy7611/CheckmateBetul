import React from 'react'
import { Users, Target, Heart, Trophy, Award, Globe } from 'lucide-react'

const AboutPage = () => {
  const teamMembers = [
    {
      name: "Avika Shukla",
      role: "Founder & Director",
      description: "16-year-old chess enthusiast and social entrepreneur from Edison Academy Magnet School, New Jersey. Passionate about using chess as a tool for empowerment.",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face"
    },
    {
      name: "Chess Expert 1",
      role: "Lead Instructor",
      description: "International chess master with extensive experience in teaching and mentoring young players.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face"
    },
    {
      name: "Community Coordinator",
      role: "Program Manager",
      description: "Local coordinator based in Betul, managing school partnerships and community outreach programs.",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face"
    }
  ]

  const milestones = [
    {
      year: "2024",
      title: "Foundation",
      description: "Checkmate Betul was founded by Avika Shukla after her inspiring visit to Betul, India."
    },
    {
      year: "2025",
      title: "First Partnerships",
      description: "Established partnerships with Little Flower Sr. Convent School and Satpuda Valley Public School."
    },
    {
      year: "2025",
      title: "Recognition",
      description: "Featured in Indian Express and recognized by FIDE Social Chess and Women's Commission."
    },
    {
      year: "2025",
      title: "Expansion",
      description: "Launched a hybrid mentorship program in Amla, Gwalior, and Uttar Pradesh and have established partnerships with schools in these districts."
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-secondary-500 text-white section-padding">
        <div className="container-custom text-center">
          <h1 className="text-3xl sm:text-4xl font-bold mb-6" data-aos="fade-up">
            About Checkmate Betul
          </h1>
          <p className="text-lg max-w-3xl mx-auto opacity-90" data-aos="fade-up" data-aos-delay="200">
            We're transforming chess into a vehicle of empowerment by bringing free, consistent instruction to underrepresented rural girls and creating a high-visibility competitive platform.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div data-aos="fade-right">
              <div className="flex items-center mb-6">
                <Target className="h-8 w-8 text-primary-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">Our Mission</h2>
              </div>
              <p className="text-base text-gray-700 leading-relaxed mb-6">
                To empower rural girls through chess education, providing them with the tools for critical thinking, confidence, and leadership while creating opportunities for recognition and growth.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center text-gray-700">
                  <Heart className="h-5 w-5 text-primary-600 mr-3" />
                  Free, consistent chess instruction for rural girls
                </li>
                <li className="flex items-center text-gray-700">
                  <Trophy className="h-5 w-5 text-primary-600 mr-3" />
                  High-visibility competitive platform with regional recognition
                </li>
                <li className="flex items-center text-gray-700">
                  <Users className="h-5 w-5 text-primary-600 mr-3" />
                  Chess-powered community of thinkers and leaders
                </li>
                <li className="flex items-center text-gray-700">
                  <Award className="h-5 w-5 text-primary-600 mr-3" />
                  Media recognition and partnership opportunities
                </li>
              </ul>
            </div>

            <div data-aos="fade-left">
              <div className="flex items-center mb-6">
                <Globe className="h-8 w-8 text-secondary-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">Our Vision</h2>
              </div>
              <p className="text-base text-gray-700 leading-relaxed mb-6">
                A world where every girl, regardless of her background or location, has access to quality chess education and the opportunity to develop strategic thinking skills that will serve her throughout life.
              </p>
              <div className="bg-gradient-to-r from-primary-50 to-secondary-50 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Core Values</h3>
                <div className="space-y-2">
                  <p className="text-gray-700">• <strong>Accessibility:</strong> Free education for all</p>
                  <p className="text-gray-700">• <strong>Empowerment:</strong> Building confidence and leadership</p>
                  <p className="text-gray-700">• <strong>Community:</strong> Creating supportive networks</p>
                  <p className="text-gray-700">• <strong>Excellence:</strong> High-quality instruction and mentorship</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Journey */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12" data-aos="fade-up">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
              Our Journey
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              From inspiration to impact - the story of Checkmate Betul's growth and achievements
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-primary-200"></div>
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div key={index} className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`} data-aos="fade-up" data-aos-delay={index * 100}>
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                    <div className="bg-white rounded-xl shadow-lg p-6">
                      <div className="text-primary-600 font-bold text-lg mb-2">{milestone.year}</div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-3">{milestone.title}</h3>
                      <p className="text-gray-700">{milestone.description}</p>
                    </div>
                  </div>
                  <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center text-white font-bold text-lg relative z-10">
                    {index + 1}
                  </div>
                  <div className="w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Meet the Team */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-12" data-aos="fade-up">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
              Meet Our Team
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Passionate individuals dedicated to empowering rural girls through chess education
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="card text-center" data-aos="fade-up" data-aos-delay={index * 100}>
                <div className="mb-6">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-32 h-32 rounded-full mx-auto object-cover shadow-lg"
                  />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{member.name}</h3>
                <p className="text-primary-600 font-medium mb-4">{member.role}</p>
                <p className="text-gray-700">{member.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recognition */}
      <section className="section-padding bg-gradient-to-r from-primary-600 to-secondary-500 text-white">
        <div className="container-custom text-center">
          <div data-aos="fade-up">
            <h2 className="text-2xl sm:text-3xl font-bold mb-6">
              Recognition & Media
            </h2>
            <p className="text-lg mb-8 max-w-3xl mx-auto opacity-90">
              Our work has been recognized by leading organizations and featured in prominent media outlets
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white bg-opacity-10 rounded-xl p-6 backdrop-blur-sm">
                <Award className="h-12 w-12 mx-auto mb-4 text-secondary-300" />
                <h3 className="text-base font-semibold mb-2">Indian Express</h3>
                <p className="text-sm opacity-90">Featured article highlighting our impact</p>
              </div>
              
              <div className="bg-white bg-opacity-10 rounded-xl p-6 backdrop-blur-sm">
                <Trophy className="h-12 w-12 mx-auto mb-4 text-secondary-300" />
                <h3 className="text-base font-semibold mb-2">FIDE Social Chess</h3>
                <p className="text-sm opacity-90">Official recognition for social impact</p>
              </div>
              
              <div className="bg-white bg-opacity-10 rounded-xl p-6 backdrop-blur-sm">
                <Users className="h-12 w-12 mx-auto mb-4 text-secondary-300" />
                <h3 className="text-base font-semibold mb-2">FIDE Women's Commission</h3>
                <p className="text-sm opacity-90">Supporting women's chess initiatives</p>
              </div>
              
              <div className="bg-white bg-opacity-10 rounded-xl p-6 backdrop-blur-sm">
                <Heart className="h-12 w-12 mx-auto mb-4 text-secondary-300" />
                <h3 className="text-base font-semibold mb-2">Gift of Chess</h3>
                <p className="text-sm opacity-90">Partnership for chess education</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default AboutPage
