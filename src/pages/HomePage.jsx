import React from 'react'
import { Link } from 'react-router-dom'
import { Play, Users, Trophy, BookOpen, ArrowRight, Target, Heart, Sparkles, Zap, Star } from 'lucide-react'
import { King, Queen, Rook, Bishop, Knight, Pawn, ChessBoard, ChessCommunityCircle } from '../components/ChessPieces'
import { ChessPlayerIcon, ChessPlayerCard } from '../components/ChessPlayerIcon'

const HomePage = () => {
  // Sample chess players data
  const chessPlayers = [
    {
      name: "Priya Sharma",
      type: "king",
      rating: 1450,
      title: "Chess Champion, Betul",
      isOnline: true,
      achievements: ["State Champion", "School Leader"],
      story: "Chess taught me to think strategically not just on the board, but in life. I now lead our school's chess club and help other girls learn."
    },
    {
      name: "Anita Patel",
      type: "queen",
      rating: 1380,
      title: "Chess Mentor, Rural India",
      isOnline: false,
      achievements: ["Tournament Organizer", "Community Leader"],
      story: "Through chess, I found my voice and confidence. Now I teach other girls in my village and organize tournaments."
    },
    {
      name: "Sakshi Verma",
      type: "knight",
      rating: 1320,
      title: "Rising Star, Madhya Pradesh",
      isOnline: true,
      achievements: ["Tech Innovator", "Future Developer"],
      story: "Chess opened doors I never knew existed. I'm now studying computer science and plan to create chess apps for rural girls."
    }
  ]

  return (
    <div className="min-h-screen elegant-section overflow-x-hidden">
      {/* Hero Section with Chess Video Background */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">

        
        {/* Chess Board Overlay */}
        <div className="absolute inset-0 bg-chessboard opacity-20"></div>
        <div className="video-overlay"></div>
        
        {/* Hero Content */}
        <div className="hero-content text-center text-dark-cream px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto" data-aos="fade-up">
            <div className="inline-flex items-center space-x-3 bg-dark-cream/10 backdrop-blur-md rounded-full px-8 py-4 mb-8 border border-accent-500/30">
              <ChessCommunityCircle className="w-8 h-8" />
              <span className="text-sm font-medium text-dark-cream">Empowering Rural Girls Through Chess</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Checkmate <span className="text-gradient">Betul</span>
            </h1>
            <p className="text-xl sm:text-2xl mb-4 font-light text-accent-500">
              Chaal Se Badlav
            </p>
            <p className="text-base sm:text-lg mb-12 max-w-4xl mx-auto leading-relaxed text-dark-cream/90">
              Transforming chess into a vehicle of empowerment by bringing free, consistent instruction to underrepresented rural girls and creating opportunities for leadership and growth.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link to="/about" className="btn-primary inline-flex items-center space-x-3 group">
                <span>Discover Our Mission</span>
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLSchvOxnVVmVOuLP1nTyniS_EomVSSFKKgGWbiewkhfJ5sDnbQ/viewform"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline text-dark-cream border-accent-500/50 hover:bg-accent-500/10 inline-flex items-center space-x-3"
              >
                <Users className="h-5 w-5" />
                <span>Join the Movement</span>
              </a>
            </div>
          </div>
        </div>
        
        {/* Animated Chess Pieces */}
        <div className="absolute top-20 left-4 sm:left-10 floating-element">
          <div className="w-16 h-16 sm:w-20 sm:h-20 bg-accent-500/20 rounded-full flex items-center justify-center backdrop-blur-sm chess-glow">
            <King className="h-8 w-8 sm:h-12 sm:w-12 text-accent-500 chess-move" />
          </div>
        </div>
        <div className="absolute top-32 right-4 sm:right-20 floating-element" style={{animationDelay: '1s'}}>
          <div className="w-12 h-12 sm:w-16 sm:h-16 bg-accent-500/20 rounded-full flex items-center justify-center backdrop-blur-sm">
            <Queen className="h-6 w-6 sm:h-10 sm:w-10 text-accent-500 chess-bounce" />
          </div>
        </div>
        <div className="absolute bottom-40 left-4 sm:left-20 floating-element" style={{animationDelay: '2s'}}>
          <div className="w-10 h-10 sm:w-14 sm:h-14 bg-accent-500/20 rounded-full flex items-center justify-center backdrop-blur-sm">
            <Rook className="h-5 w-5 sm:h-8 sm:w-8 text-accent-500 chess-rotate" />
          </div>
        </div>
        <div className="absolute bottom-20 right-4 sm:right-16 floating-element" style={{animationDelay: '3s'}}>
          <div className="w-12 h-12 sm:w-18 sm:h-18 bg-accent-500/20 rounded-full flex items-center justify-center backdrop-blur-sm">
            <Bishop className="h-6 w-6 sm:h-10 sm:w-10 text-accent-500 chess-move" />
          </div>
        </div>
      </section>

      {/* Chess Community Section */}
      <section className="section-padding bg-dark-cream">
        <div className="container-custom">
          <div className="text-center mb-16" data-aos="fade-up">
            <div className="inline-flex items-center space-x-2 bg-accent-500/10 rounded-full px-4 py-2 mb-6">
              <ChessCommunityCircle className="w-6 h-6" />
              <span className="text-sm font-medium text-accent-700">Our Chess Community</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-dark-plum mb-6">
              Meet Our <span className="text-gradient">Chess Champions</span>
            </h2>
            <p className="text-lg text-dark-plum/80 max-w-3xl mx-auto">
              Real stories from rural girls who are transforming their lives through chess
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {chessPlayers.map((player, index) => (
              <ChessPlayerCard 
                key={index}
                player={player}
                data-aos="fade-up"
                data-aos-delay={100 * (index + 1)}
              />
            ))}
          </div>


        </div>
      </section>

      {/* Avika's Story with Chess Elements */}
      <section className="section-padding elegant-section">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div data-aos="fade-right">
              <div className="inline-flex items-center space-x-2 bg-dark-cream/10 rounded-full px-4 py-2 mb-6">
                <Heart className="h-4 w-4 text-accent-500" />
                <span className="text-sm font-medium text-accent-500">Founder's Story</span>
              </div>
              
              <h2 className="text-3xl sm:text-4xl font-bold text-dark-cream mb-8 leading-tight">
                Meet <span className="text-gradient">Avika</span>
              </h2>
              
              <div className="space-y-6 text-dark-cream/90 leading-relaxed text-base">
                <p className="text-lg">
                  Avika grew up with two passions: chess and giving back. From an early age, she realized that chess is more than just a game; it's a tool for critical thinking, confidence, and leadership.
                </p>
                <p>
                  As she deepened her involvement in competitive chess, she also became increasingly aware of the barriers that young girls, especially in rural communities, face in accessing opportunities to learn and grow.
                </p>
                <p>
                  During a visit to Betul, India, Avika was inspired by the potential she saw in young girls who simply lacked access to the right resources. She founded Checkmate Betul to change that by using chess as a gateway to empowerment.
                </p>
                <p>
                  Now a 16-year-old student at the Edison Academy Magnet School in Edison, New Jersey, Avika continues her mission: to ensure that every girl, no matter where she comes from, can sit across a chessboard and believe in her power to win, both in the game and in life.
                </p>
              </div>
            </div>
            
            <div data-aos="fade-left" className="relative">
              <div className="aspect-square bg-gradient-to-br from-accent-500/20 via-accent-500/10 to-dark-cream/20 rounded-3xl p-12 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-accent-500/10 to-accent-500/5 rounded-3xl"></div>
                
                {/* Chess pieces representing Avika's journey */}
                <div className="relative z-10">
                  <div className="grid grid-cols-3 gap-4">
                    <King className="h-16 w-16 text-accent-500 chess-glow" />
                    <Queen className="h-16 w-16 text-accent-500 chess-move" />
                    <Pawn className="h-12 w-12 text-accent-500 chess-bounce" />
                    <Rook className="h-14 w-14 text-accent-500 chess-rotate" />
                    <Bishop className="h-14 w-14 text-accent-500 chess-move" />
                    <Knight className="h-12 w-12 text-accent-500 chess-bounce" />
                  </div>
                </div>
                
                {/* Decorative chess elements */}
                <div className="absolute top-8 right-8 w-8 h-8 bg-accent-500/30 rounded-full chess-bounce"></div>
                <div className="absolute bottom-12 left-8 w-6 h-6 bg-accent-500/30 rounded-full chess-move"></div>
                <div className="absolute top-1/2 left-4 w-4 h-4 bg-accent-500/30 rounded-full chess-rotate"></div>
              </div>
              
              <div className="absolute bottom-0 right-0 elegant-card rounded-2xl shadow-2xl p-4 sm:p-6">
                <div className="flex items-center space-x-3 mb-2">
                  <Trophy className="h-6 w-6 text-accent-500" />
                  <span className="font-bold text-dark-plum text-lg">16 years old</span>
                </div>
                <p className="text-sm text-dark-plum/80 font-medium">Edison Academy Magnet School</p>
                <p className="text-xs text-dark-plum/60 mt-1">New Jersey, USA</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Chess Impact Statistics */}
      <section className="section-padding bg-dark-cream">
        <div className="container-custom">
          <div className="text-center mb-16" data-aos="fade-up">
            <div className="inline-flex items-center space-x-2 bg-accent-500/10 rounded-full px-4 py-2 mb-6">
              <Zap className="h-4 w-4 text-accent-500" />
              <span className="text-sm font-medium text-accent-700">Chess Impact</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-dark-plum mb-6">
              Chess Has the Power to <span className="text-gradient">Transform Lives</span>
            </h2>
            <p className="text-lg text-dark-plum/80 max-w-3xl mx-auto">
              Through strategic thinking and community building, we're creating lasting change in rural India
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="chess-stats-card text-center group" data-aos="fade-up" data-aos-delay="100">
              <div className="bg-gradient-to-br from-accent-500/20 to-accent-500/10 rounded-2xl w-20 h-20 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Target className="h-10 w-10 text-accent-500 chess-bounce" />
              </div>
              <h3 className="text-3xl font-bold text-dark-plum mb-3">25% Higher</h3>
              <p className="text-lg font-semibold text-dark-plum/80 mb-4">Logical Reasoning</p>
              <p className="text-dark-plum/70">
                Girls trained in chess scored significantly higher in cognitive assessments compared to their peers
              </p>
            </div>

            <div className="chess-stats-card text-center group" data-aos="fade-up" data-aos-delay="200">
              <div className="bg-gradient-to-br from-accent-500/20 to-accent-500/10 rounded-2xl w-20 h-20 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Users className="h-10 w-10 text-accent-500 chess-move" />
              </div>
              <h3 className="text-3xl font-bold text-dark-plum mb-3">150+</h3>
              <p className="text-lg font-semibold text-dark-plum/80 mb-4">Girls Empowered</p>
              <p className="text-dark-plum/70">
                Rural girls have gained confidence, leadership skills, and strategic thinking through our programs
              </p>
            </div>

            <div className="chess-stats-card text-center group" data-aos="fade-up" data-aos-delay="300">
              <div className="bg-gradient-to-br from-accent-500/20 to-accent-500/10 rounded-2xl w-20 h-20 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Trophy className="h-10 w-10 text-accent-500 chess-glow" />
              </div>
              <h3 className="text-3xl font-bold text-dark-plum mb-3">₹150 Cr</h3>
              <p className="text-lg font-semibold text-dark-plum/80 mb-4">Market Opportunity</p>
              <p className="text-dark-plum/70">
                Chess education market in India, with only 5% reaching rural areas - our mission to bridge this gap
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Chess Program Features */}
      <section className="section-padding elegant-section">
        <div className="container-custom">
          <div className="text-center mb-16" data-aos="fade-up">
            <h2 className="text-3xl sm:text-4xl font-bold text-dark-cream mb-6">
              Our <span className="text-gradient">Chess Programs</span>
            </h2>
            <p className="text-lg text-dark-cream/90 max-w-3xl mx-auto">
              Four pillars of chess development that create lasting impact in rural communities
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="elegant-card group hover:scale-105 transition-all duration-500 rounded-2xl p-8" data-aos="fade-up" data-aos-delay="100">
              <div className="bg-gradient-to-br from-accent-500/20 to-accent-500/10 rounded-2xl w-16 h-16 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <BookOpen className="h-8 w-8 text-accent-500 chess-move" />
              </div>
              <h3 className="text-xl font-bold text-dark-plum mb-4">Online Mentorship</h3>
              <p className="text-dark-plum/80 mb-4">
                Virtual coaching sessions with expert chess instructors accessible from anywhere
              </p>
              <ul className="space-y-2 text-sm text-dark-plum/70">
                <li>• One-on-one coaching</li>
                <li>• Interactive puzzles</li>
                <li>• Progress tracking</li>
              </ul>
            </div>

            <div className="elegant-card group hover:scale-105 transition-all duration-500 rounded-2xl p-8" data-aos="fade-up" data-aos-delay="200">
              <div className="bg-gradient-to-br from-accent-500/20 to-accent-500/10 rounded-2xl w-16 h-16 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Users className="h-8 w-8 text-accent-500 chess-bounce" />
              </div>
              <h3 className="text-xl font-bold text-dark-plum mb-4">In-Person Training</h3>
              <p className="text-dark-plum/80 mb-4">
                Local workshops and training sessions in partnership with schools
              </p>
              <ul className="space-y-2 text-sm text-dark-plum/70">
                <li>• School-based clubs</li>
                <li>• Equipment provision</li>
                <li>• Local tournaments</li>
              </ul>
            </div>

            <div className="elegant-card group hover:scale-105 transition-all duration-500 rounded-2xl p-8" data-aos="fade-up" data-aos-delay="300">
              <div className="bg-gradient-to-br from-accent-500/20 to-accent-500/10 rounded-2xl w-16 h-16 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Heart className="h-8 w-8 text-accent-500 chess-rotate" />
              </div>
              <h3 className="text-xl font-bold text-dark-plum mb-4">Community Support</h3>
              <p className="text-dark-plum/80 mb-4">
                WhatsApp community network for continuous learning and encouragement
              </p>
              <ul className="space-y-2 text-sm text-dark-plum/70">
                <li>• Daily tips & puzzles</li>
                <li>• Peer support</li>
                <li>• Resource sharing</li>
              </ul>
            </div>

            <div className="elegant-card group hover:scale-105 transition-all duration-500 rounded-2xl p-8" data-aos="fade-up" data-aos-delay="400">
              <div className="bg-gradient-to-br from-accent-500/20 to-accent-500/10 rounded-2xl w-16 h-16 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Trophy className="h-8 w-8 text-accent-500 chess-glow" />
              </div>
              <h3 className="text-xl font-bold text-dark-plum mb-4">Multilingual Access</h3>
              <p className="text-dark-plum/80 mb-4">
                Chess education available in multiple languages to ensure accessibility
              </p>
              <ul className="space-y-2 text-sm text-dark-plum/70">
                <li>• Hindi & English</li>
                <li>• Cultural adaptation</li>
                <li>• Inclusive materials</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action with Chess Theme */}
      <section className="section-padding bg-gradient-to-r from-dark-plum via-dark-plum to-accent-500/20 text-dark-cream relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-dark-plum/90 to-accent-500/10"></div>
        
        {/* Chess pieces floating in background */}
        <div className="absolute top-10 left-10 opacity-20">
          <King className="h-16 w-16 text-accent-500 chess-move" />
        </div>
        <div className="absolute top-20 right-20 opacity-20">
          <Queen className="h-14 w-14 text-accent-500 chess-bounce" />
        </div>
        <div className="absolute bottom-20 left-20 opacity-20">
          <Rook className="h-12 w-12 text-accent-500 chess-rotate" />
        </div>
        <div className="absolute bottom-10 right-10 opacity-20">
          <Bishop className="h-14 w-14 text-accent-500 chess-move" />
        </div>
        
        <div className="container-custom text-center relative z-10">
          <div data-aos="fade-up">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">
              Join Our <span className="text-accent-500">Chess Community</span>
            </h2>
            <p className="text-lg mb-12 max-w-4xl mx-auto opacity-90 leading-relaxed">
              Be part of the movement that's transforming rural India through chess. Join our community of champions and help us reach more girls with the power of strategic thinking.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLSchvOxnVVmVOuLP1nTyniS_EomVSSFKKgGWbiewkhfJ5sDnbQ/viewform"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-accent-500 text-dark-plum hover:bg-accent-600 font-semibold py-4 px-8 rounded-xl transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1 inline-flex items-center space-x-3"
              >
                <span>Join Our Program</span>
                <ArrowRight className="h-5 w-5" />
              </a>
              <Link
                to="/contact"
                className="border-2 border-accent-500/50 text-dark-cream hover:bg-accent-500/10 font-semibold py-4 px-8 rounded-xl transition-all duration-300 backdrop-blur-sm inline-flex items-center space-x-3"
              >
                <span>Get In Touch</span>
                <Play className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default HomePage
