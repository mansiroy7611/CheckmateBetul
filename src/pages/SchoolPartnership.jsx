import React from 'react'

const partners = [
    {
        id: 1,
        name: 'Srijan Learning Hub',
        location: 'Bhadohi, Uttar Pradesh',
        img: 'https://res.cloudinary.com/dhpmhhzhv/image/upload/v1763543583/Screenshot_2025-11-19_122026_fnzfsh.png',
        blurb: 'Local outreach program focusing on after-school learning and chess introduction for beginners.'
    },
    {
        id: 2,
        name: 'Satpuda Valley',
        location: 'Satpuda Region',
        img: 'https://res.cloudinary.com/dhpmhhzhv/image/upload/v1763543583/Screenshot_2025-11-19_122049_fhr0id.png',
        blurb: 'Community school partnership bringing chess into rural classrooms and activity clubs.'
    },
    {
        id: 3,
        name: 'Little Flower',
        location: 'Local Primary School',
        img: 'https://res.cloudinary.com/dhpmhhzhv/image/upload/v1763543582/Screenshot_2025-11-19_122106_docoop.png',
        blurb: 'Early-years program that introduces girls to chess through play-based learning.'
    },
]

const SchoolPartnership = () => {
    return (
        <div className="min-h-screen bg-dark-cream text-dark-plum font-sans">
            <section className="py-12">
                <div className="container-custom">
                    <div className="bg-white rounded-2xl shadow-lg p-8">
                        <div className="text-center mb-6">
                            <h1 className="text-4xl md:text-5xl font-extrabold">School Partnerships</h1>
                            <p className="mt-3 text-primary-700 max-w-3xl mx-auto">We work with local schools and trusted partners to create safe, inclusive chess learning opportunities for girls.</p>
                        </div>

                        {/* Partners row */}
                        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                            {partners.map((p, i) => (
                                <article key={p.id} className="bg-white rounded-xl shadow-xl overflow-hidden border border-transparent hover:border-accent-200 transition-all">
                                    <div className="">
                                        <div className=" hidden md:block">
                                            <img src={p.img} alt={p.name} className="w-full h-full object-cover rounded-l-xl" />
                                        </div>
                                        <div className="p-6 md:p-8 flex-1">
                                            <h3 className="text-2xl font-semibold text-dark-plum">{p.name}</h3>
                                            <p className="text-sm text-accent-600 mt-1">{p.location}</p>
                                            <p className="mt-4 text-gray-700">{p.blurb}</p>
                                            
                                        </div>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-12">
                <div className="container-custom">

                    <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
                        <div className="text-center mb-6">
                            <h1 className="text-4xl md:text-5xl font-extrabold">Our partnership with ChessKid</h1>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                            <div>
                                <p className="text-primary-700 text-lg">At Checkmate Betul, we believe that every girl deserves the opportunity to learn, play, and thrive through chess. To make this vision a reality, we are proud to partner with ChessKid, a trusted platform designed to provide a safe, engaging, and structured online chess experience for young learners.</p>
                                <p className="mt-4 text-gray-700 leading-relaxed">Through this partnership, 75 students in Betul, Madhya Pradesh, gain full access to ChessKid’s Gold membership features, including interactive tutorials, level-based challenges, unlimited puzzles, and safe online play. Many of our students are encountering chess for the first time, and ChessKid’s step-by-step learning paths guide them from mastering basic piece movements to advanced tactics like forks, pins, and checkmates. By providing a safe online environment, the platform enables girls to form friendships, engage in healthy competition, and develop leadership skills in a supportive community.</p>
                            </div>

                            <div>
                                <div className="w-full h-64 md:h-72 overflow-hidden rounded-lg">
                                    <img src="https://res.cloudinary.com/dhpmhhzhv/image/upload/v1763543519/Screenshot_2025-11-19_144014_wvukiu.png" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default SchoolPartnership
