import React from 'react'
import { Camera, Users, Trophy, Heart, Play, Download } from 'lucide-react'

const GalleryPage = () => {
  const galleryImages = [
    {
      id: 1,
      src: "https://images.unsplash.com/photo-1606092195730-5d7b9af1efc5?w=600&h=400&fit=crop",
      title: "Chess Training Session",
      description: "Girls learning chess strategies during an in-person training session",
      category: "Training"
    },
    {
      id: 2,
      src: "https://images.unsplash.com/photo-1553484771-371a605b060b?w=600&h=400&fit=crop",
      title: "Online Mentorship",
      description: "Virtual coaching session connecting rural students with expert instructors",
      category: "Online"
    },
    {
      id: 3,
      src: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop",
      title: "School Partnership",
      description: "Students at Little Flower Sr. Convent School participating in chess club",
      category: "School"
    },
    {
      id: 4,
      src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=400&fit=crop",
      title: "Tournament Preparation",
      description: "Girls preparing for their first competitive chess tournament",
      category: "Competition"
    },
    {
      id: 5,
      src: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=400&fit=crop",
      title: "Community Building",
      description: "WhatsApp community members sharing chess tips and encouragement",
      category: "Community"
    },
    {
      id: 6,
      src: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=600&h=400&fit=crop",
      title: "Award Ceremony",
      description: "Recognizing outstanding achievements in chess education",
      category: "Recognition"
    },
    {
      id: 7,
      src: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&h=400&fit=crop",
      title: "Multilingual Learning",
      description: "Chess instruction in Hindi and English for better accessibility",
      category: "Education"
    },
    {
      id: 8,
      src: "https://images.unsplash.com/photo-1544717297-fa95b6ee9643?w=600&h=400&fit=crop",
      title: "Success Stories",
      description: "Celebrating the achievements of our chess champions",
      category: "Success"
    }
  ]

  const categories = ["All", "Training", "Online", "School", "Competition", "Community", "Recognition", "Education", "Success"]

  const stats = [
    {
      icon: Users,
      number: "150+",
      label: "Students Trained",
      description: "Girls empowered through chess education"
    },
    {
      icon: Trophy,
      number: "25+",
      label: "Tournaments",
      description: "Competitions organized and participated"
    },
    {
      icon: Heart,
      number: "5",
      label: "School Partners",
      description: "Educational institutions collaborating with us"
    },
    {
      icon: Camera,
      number: "1000+",
      label: "Memories Created",
      description: "Moments captured in our journey"
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-900 to-primary-700 text-primary-100 section-padding">
        <div className="container-custom text-center">
          <h1 className="text-3xl sm:text-4xl font-bold mb-6" data-aos="fade-up">
            Gallery
          </h1>
          <p className="text-lg max-w-3xl mx-auto opacity-90" data-aos="fade-up" data-aos-delay="200">
            Capturing moments of empowerment, learning, and achievement in our chess education journey
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center" data-aos="fade-up" data-aos-delay={index * 100}>
                <div className="bg-primary-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="h-10 w-10 text-primary-900" />
                </div>
                <h3 className="text-2xl font-bold text-primary-900 mb-2">{stat.number}</h3>
                <p className="text-base font-semibold text-gray-900 mb-1">{stat.label}</p>
                <p className="text-gray-600 text-sm">{stat.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-8" data-aos="fade-up">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Journey in Pictures</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Explore our gallery to see the impact of chess education on rural girls
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4 mb-12" data-aos="fade-up" data-aos-delay="200">
            {categories.map((category) => (
              <button
                key={category}
                className={`px-6 py-3 rounded-full text-sm font-medium transition-colors ${
                  category === "All"
                    ? "bg-primary-900 text-primary-100"
                    : "bg-white text-gray-700 hover:bg-primary-100 hover:text-primary-900 border border-gray-200"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {galleryImages.map((image, index) => (
              <div key={image.id} className="card overflow-hidden group" data-aos="fade-up" data-aos-delay={index * 100}>
                <div className="aspect-video overflow-hidden mb-4">
                  <img
                    src={image.src}
                    alt={image.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="flex items-center justify-between mb-2">
                  <span className="bg-primary-100 text-primary-900 px-3 py-1 rounded-full text-xs font-medium">
                    {image.category}
                  </span>
                  <div className="flex space-x-2">
                    <button className="p-2 text-gray-400 hover:text-primary-900 transition-colors">
                      <Play className="h-4 w-4" />
                    </button>
                    <button className="p-2 text-gray-400 hover:text-primary-900 transition-colors">
                      <Download className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                <h3 className="text-base font-semibold text-gray-900 mb-2">{image.title}</h3>
                <p className="text-gray-600 text-sm">{image.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-12" data-aos="fade-up">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Featured Videos</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Watch our students in action and learn about our impact
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="card" data-aos="fade-right">
              <div className="aspect-video bg-gradient-to-br from-primary-100 to-primary-200 rounded-lg mb-4 flex items-center justify-center">
                <Play className="h-16 w-16 text-primary-900" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Student Success Stories</h3>
              <p className="text-gray-600 mb-4">
                Hear directly from our students about how chess education has transformed their lives and built their confidence.
              </p>
              <button className="btn-primary">
                Watch Video
              </button>
            </div>

            <div className="card" data-aos="fade-left">
              <div className="aspect-video bg-gradient-to-br from-primary-200 to-primary-300 rounded-lg mb-4 flex items-center justify-center">
                <Play className="h-16 w-16 text-primary-900" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Training Session Highlights</h3>
              <p className="text-gray-600 mb-4">
                See our expert instructors in action, teaching strategic thinking and chess fundamentals to rural girls.
              </p>
              <button className="btn-primary">
                Watch Video
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="section-padding bg-gradient-to-r from-primary-900 to-primary-700 text-primary-100">
        <div className="container-custom text-center">
          <div data-aos="fade-up">
            <h2 className="text-2xl sm:text-3xl font-bold mb-6">
              Be Part of Our Story
            </h2>
            <p className="text-lg mb-8 max-w-3xl mx-auto opacity-90">
              Join us in creating more moments of empowerment and achievement. Your support helps us reach more rural girls with chess education.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLSchvOxnVVmVOuLP1nTyniS_EomVSSFKKgGWbiewkhfJ5sDnbQ/viewform"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary-100 text-primary-900 hover:bg-primary-200 font-semibold py-3 px-8 rounded-lg transition-colors duration-200 shadow-lg hover:shadow-xl inline-flex items-center space-x-2"
              >
                <span>Join Our Program</span>
                <Users className="h-5 w-5" />
              </a>
              <a
                href="mailto:checkmatebetul@gmail.com"
                className="border-2 border-primary-100 text-primary-100 hover:bg-primary-100 hover:text-primary-900 font-semibold py-3 px-8 rounded-lg transition-all duration-200 inline-flex items-center space-x-2"
              >
                <span>Share Your Story</span>
                <Camera className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default GalleryPage
