import React from 'react'
import { Calendar, User, Tag, ArrowRight, Search } from 'lucide-react'

const BlogPage = () => {
  const blogPosts = [
    {
      id: 1,
      title: "The Power of Chess in Rural Education",
      excerpt: "Exploring how chess education can transform learning outcomes for rural girls and create pathways to empowerment.",
      author: "Avika Shukla",
      date: "2024-01-15",
      category: "Education",
      image: "https://images.unsplash.com/photo-1606092195730-5d7b9af1efc5?w=600&h=400&fit=crop",
      readTime: "5 min read"
    },
    {
      id: 2,
      title: "Building Confidence Through Strategic Thinking",
      excerpt: "How chess teaches girls to think strategically, make decisions under pressure, and build confidence in their abilities.",
      author: "Chess Expert Team",
      date: "2024-01-10",
      category: "Psychology",
      image: "https://images.unsplash.com/photo-1553484771-371a605b060b?w=600&h=400&fit=crop",
      readTime: "7 min read"
    },
    {
      id: 3,
      title: "Success Stories from Betul",
      excerpt: "Meet the inspiring young girls who have transformed their lives through chess education and community support.",
      author: "Community Coordinator",
      date: "2024-01-05",
      category: "Success Stories",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop",
      readTime: "6 min read"
    },
    {
      id: 4,
      title: "The Science Behind Chess and Cognitive Development",
      excerpt: "Research-backed insights into how chess training improves logical reasoning, memory, and problem-solving skills.",
      author: "Research Team",
      date: "2023-12-28",
      category: "Research",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=400&fit=crop",
      readTime: "8 min read"
    },
    {
      id: 5,
      title: "Creating Inclusive Learning Environments",
      excerpt: "How we adapt our curriculum to different languages and cultural contexts to ensure accessibility for all students.",
      author: "Curriculum Team",
      date: "2023-12-20",
      category: "Inclusion",
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=400&fit=crop",
      readTime: "4 min read"
    },
    {
      id: 6,
      title: "Partnerships That Make a Difference",
      excerpt: "The importance of school partnerships and community support in creating sustainable chess education programs.",
      author: "Partnership Team",
      date: "2023-12-15",
      category: "Partnerships",
      image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=600&h=400&fit=crop",
      readTime: "5 min read"
    }
  ]

  const categories = ["All", "Education", "Psychology", "Success Stories", "Research", "Inclusion", "Partnerships"]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-secondary-500 text-white section-padding">
        <div className="container-custom text-center">
          <h1 className="text-3xl sm:text-4xl font-bold mb-6" data-aos="fade-up">
            Our Blog
          </h1>
          <p className="text-lg max-w-3xl mx-auto opacity-90" data-aos="fade-up" data-aos-delay="200">
            Insights, stories, and research on chess education, empowerment, and community impact
          </p>
        </div>
      </section>



      {/* Featured Article */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="card mb-12" data-aos="fade-up">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="aspect-video rounded-lg overflow-hidden">
                <img
                  src={blogPosts[0].image}
                  alt={blogPosts[0].title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-col justify-center">
                <div className="flex items-center space-x-4 mb-4">
                  <span className="bg-primary-100 text-primary-800 px-3 py-1 rounded-full text-sm font-medium">
                    {blogPosts[0].category}
                  </span>
                  <span className="text-gray-500 text-sm">{blogPosts[0].readTime}</span>
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">{blogPosts[0].title}</h2>
                <p className="text-gray-700 mb-6 text-base leading-relaxed">{blogPosts[0].excerpt}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                      <User className="h-5 w-5 text-primary-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{blogPosts[0].author}</p>
                      <p className="text-sm text-gray-500">{blogPosts[0].date}</p>
                    </div>
                  </div>
                  <button className="btn-primary inline-flex items-center space-x-2">
                    <span>Read More</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.slice(1).map((post, index) => (
              <article key={post.id} className="card" data-aos="fade-up" data-aos-delay={index * 100}>
                <div className="aspect-video rounded-lg overflow-hidden mb-4">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="flex items-center space-x-4 mb-3">
                  <span className="bg-primary-100 text-primary-800 px-2 py-1 rounded-full text-xs font-medium">
                    {post.category}
                  </span>
                  <span className="text-gray-500 text-sm">{post.readTime}</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3 line-clamp-2">{post.title}</h3>
                <p className="text-gray-700 mb-4 line-clamp-3">{post.excerpt}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                      <User className="h-4 w-4 text-gray-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{post.author}</p>
                      <p className="text-xs text-gray-500">{post.date}</p>
                    </div>
                  </div>
                  <button className="text-primary-600 hover:text-primary-700 font-medium text-sm flex items-center space-x-1">
                    <span>Read</span>
                    <ArrowRight className="h-3 w-3" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="section-padding bg-gradient-to-r from-primary-600 to-secondary-500 text-white">
        <div className="container-custom text-center">
          <div data-aos="fade-up">
            <h2 className="text-2xl sm:text-3xl font-bold mb-6">
              Stay Updated
            </h2>
            <p className="text-lg mb-8 max-w-3xl mx-auto opacity-90">
              Subscribe to our newsletter for the latest articles, success stories, and program updates
            </p>
            <div className="max-w-md mx-auto flex gap-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:ring-2 focus:ring-white focus:outline-none"
              />
              <button className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-3 px-6 rounded-lg transition-colors duration-200">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default BlogPage
