import React from 'react'

const members = [
  {
    id: 'zara',
    name: 'Zara Majid',
    title: 'Woman Candidate Master (WCM)',
    img: 'https://res.cloudinary.com/dhpmhhzhv/image/upload/v1763546276/Zara_Majid__Ms_Leah_G9-6_-_Zara_Majid_xgz8vt.jpg',
    bio: `Zara Majid is a Woman Candidate Master (WCM) and student at Cayman International School who has represented the Cayman Islands in both local and international chess tournaments, including the 2024 FIDE Olympiad in Budapest. She’s excited to join Checkmate Betul to inspire young girls through chess and help build a global community of empowered players. Off the board, Zara enjoys running, playing steel pan, advocating for climate action, mentoring in robotics, and exploring creative outlets like writing and design.`
  },
  {
    id: 'iris',
    name: 'Iris Mou',
    title: 'WIM',
    img: 'https://res.cloudinary.com/dhpmhhzhv/image/upload/v1763546277/iris_headshot_1_-_Iris_Mou_adbiv8.jpg',
    bio: `WIM Iris Mou is a junior at the Dalton School in NYC. A five-time KCF All-Girls National Champion and Life Master, she currently ranks as the sixth highest-rated girl under 21 in the US. Having experienced firsthand the gender gap at the top level, Iris is deeply committed to empowering and supporting young girls in the game. Outside of chess, she helps lead BridGEN Intergenerational Youth, co-founded Rooks and Roots, and enjoys 3D Modeling, game development, and graphic design.`
  },
  {
    id: 'eesha',
    name: 'Eesha Gorantla',
    title: '',
    img: 'https://res.cloudinary.com/dhpmhhzhv/image/upload/v1763546274/WhatsApp_Image_2025-07-12_at_16.19.34_47da099c_-_Eesha_b2ia0v.jpg',
    bio: `Eesha is a competitive chess player and an incoming junior from Edison, New Jersey. She is part of the NJ Youth Chess Team and leads her school's chess team as the VP. As a player who got in touch with chess during COVID, she's been grateful for the opportunity to be introduced to this sport and aspires to make chess more accessible to other girls as well through Checkmate Betul. Beyond chess, Eesha enjoys public speaking, playing the violin, and swimming.`
  },
  {
    id: 'claire',
    name: 'Claire Cheng',
    title: '',
    img: 'https://res.cloudinary.com/dhpmhhzhv/image/upload/v1763546273/IMG_7783-removebg-preview_1_-_Claire_Cheng_q9at8e.png',
    bio: `Claire Cheng is a rising junior at Livingston High School in New Jersey, where she serves as varsity team captain and president of the LHS Chess Team/Club, three-time New Jersey High School State Champions. A competitive player for over half her life, she has qualified for events like World Cadet, World Youth, and the Ruth Haring National Tournament of Girls. Claire is passionate about promoting gender equity in chess and is part of Chess4Girls, a Tri-State initiative to support and empower young girls in the game. Outside of chess, she enjoys composing music, playing the clarinet, and volunteering at her local animal shelter.`
  },
    {
    id: 'shreya',
    name: 'Shreya Soni',
    title: 'On-ground lead (Betul)',
    img: 'https://res.cloudinary.com/dhpmhhzhv/image/upload/v1763546274/Shreya_soni_-_Shreya_Soni_vzlbii.png',
    bio: `Shreya Soni, 18 years old, is from Betul. She studied at Little Flower School, where she built a strong foundation and discovered her love for learning. She began playing chess just eight months ago, and although her current rating is 700, the game has already become an important part of her life. Chess has taught her to stay calm, think ahead, and never give up. She wants to share these lessons with other girls in Betul. As the on-ground lead for Checkmate Betul, she is dedicated to reaching schools, mentoring beginners, and demonstrating that years of experience are not necessary to start. All that is required is passion and the courage to make the first move.`
  },

  {
    id: 'audrey',
    name: 'Audrey Smith',
    title: '',
    img: 'https://res.cloudinary.com/dhpmhhzhv/image/upload/v1763546279/IMG_1238_-_Audrey_Smith_omzfrm.png',
    bio: `Audrey Smith is a rising senior at Palisades Charter High School. She has played chess for 12 years and is president of her high school’s chess club. In addition to chess, she loves photography, mock trials, and journalism. She is a varsity cheerleader, LA Youth Ambassador, Managing Editor of her school newspaper, and Queens United Chess Ambassador.`
  },
    {
    id: 'christina',
    name: 'Christina Aziz',
    title: '',
    img: 'https://res.cloudinary.com/dhpmhhzhv/image/upload/v1763546274/Screenshot_2025-05-29_143656_-_Christina_Aziz_sxtrkq.png',
    bio: `Christina Aziz is a 19-year-old Gambian-Lebanese chess educator, player, and advocate who recently completed her A-Levels. She began playing chess at an early age and went on to represent The Gambia’s national team in the 2020 and 2021 Online Olympiads. Driven by a passion for inclusive education, Christina co-founded Chess in Gambia Schools and Communities, a nonprofit organization dedicated to making chess accessible to all. Through this initiative, she has reached nearly 2,000 children by establishing school chess clubs, providing coaching, donating chess sets, and delivering engaging chess presentations. Christina is a FIDE Lead School Instructor and Lecturer, a Candidate FIDE Senior Lead Instructor, and a Candidate FIDE Arbiter. She also serves as the Gambian ambassador for The Gift of Chess, helping to distribute resources and promote the game nationwide. In addition to her educational work, Christina is a member of both the FIDE Social Commission and FIDE Women’s Commission. She brought the FIDE INFINITE Project to The Gambia to support children on the autism spectrum, and she leads programs such as Chess for Freedom (chess in prisons and juvenile detention centers), Chess for Connection (chess for the elderly) and Chess for Inclusivity (chess as a tool to encourage and include people with disabilities).`
  },

]

const Team = () => {
  return (
    <div className="min-h-screen bg-dark-cream text-dark-plum font-sans">
      <div className="container-custom p-12">
        {/* Founder / hero */}
        <div className="bg-white rounded-3xl shadow-lg p-8 md:p-12 mb-10 flex flex-col md:flex-row items-center md:items-stretch gap-6">
          <div className="md:w-1/3 flex items-center justify-center">
            <div className="relative">
              <img className='h-64 w-64 rounded-full' src="https://res.cloudinary.com/dhpmhhzhv/image/upload/v1763546278/headshotchesskid_-_Avika_Shukla_vgkdvu.png" />
              <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-accent-500 text-white rounded-full px-4 py-1 text-sm font-semibold">Founder</div>
            </div>
          </div>

          <div className="md:w-2/3 text-center md:text-left pt-8">
            <h1 className="text-3xl md:text-4xl font-extrabold">Founder & Leadership</h1>
            <p className="mt-4 text-dark-plum text-lg md:text-xl max-w-3xl">Our founder leads with the vision to bring chess education to girls across rural and urban communities. The team below supports programming, coaching, and community outreach.</p>
            <div className="mt-6">
              <a className="inline-block px-6 py-3 bg-dark-gold text-dark-plum rounded-md shadow-sm hover:shadow-md" href="#team-list">Meet the team</a>
            </div>
          </div>
        </div>

        {/* Team grid */}
        <section id="team-list" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {members.map((m) => (
            <article key={m.id} className="bg-white rounded-2xl shadow-md overflow-hidden">
              <div className="h-80 ">
                <img src={m.img} alt={m.name} className="w-full h-full object-cover" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-dark-plum">{m.name}</h3>
                {m.title && <p className="text-sm text-accent-600 mt-1">{m.title}</p>}
                <p className="mt-4 text-sm text-gray-700 leading-relaxed">{m.bio}</p>
              </div>
            </article>
          ))}
        </section>
      </div>
    </div>
  )
}

export default Team
