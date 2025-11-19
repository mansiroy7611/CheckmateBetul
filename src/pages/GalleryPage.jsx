import React, { useEffect, useRef } from 'react'

const GalleryPage = () => {
  const galleryImages = [
    { id: 1, src: "https://res.cloudinary.com/dhpmhhzhv/image/upload/v1763536471/Copy_of_Screenshot_2025-07-31_113758_k0i2lb.png", title: "Gallery image 1", headline: "Club Finals Night", description: "Friendly rapid matches and coaching moments from the finals." },
    { id: 2, src: "https://res.cloudinary.com/dhpmhhzhv/image/upload/v1763536476/Copy_of_FirstMeeting_lxb54s.png", title: "Gallery image 2" },
    { id: 3, src: "https://res.cloudinary.com/dhpmhhzhv/image/upload/v1763536474/Copy_of_Screenshot_2025-07-14_at_10.37.14_AM_txjrhd.png", title: "Gallery image 3" },
    { id: 4, src: "https://res.cloudinary.com/dhpmhhzhv/image/upload/v1763536473/Copy_of_Screenshot_2025-07-21_at_11.39.15_AM_ktzqem.png", title: "Gallery image 4", headline: "First Meeting", description: "Our very first meetup — introductions and opening theory." },
    { id: 5, src: "https://res.cloudinary.com/dhpmhhzhv/image/upload/v1763536472/Copy_of_Screenshot_2025-07-14_at_11.00.50_AM_yhkabo.png", title: "Gallery image 5" },
    { id: 6, src: "https://res.cloudinary.com/dhpmhhzhv/image/upload/v1763536472/Copy_of_Screenshot_2025-07-15_at_11.31.59_AM_zvumy5.png", title: "Gallery image 6" },
    { id: 7, src: "https://res.cloudinary.com/dhpmhhzhv/image/upload/v1763536472/Copy_of_Screenshot_2025-07-14_at_11.01.07_AM_qtij7k.png", title: "Gallery image 7" },
    { id: 8, src: "https://res.cloudinary.com/dhpmhhzhv/image/upload/v1763536471/Copy_of_Screenshot_2025-07-30_at_11.37.41_AM_xwzmj1.png", title: "Gallery image 8", headline: "Training Day", description: "Tactics session focusing on forks, pins and skewers." },
    { id: 9, src: "https://res.cloudinary.com/dhpmhhzhv/image/upload/v1763536471/Copy_of_Screenshot_2025-07-17_at_11.34.06_AM_ff0sux.png", title: "Gallery image 9" },
    { id: 10, src: "https://res.cloudinary.com/dhpmhhzhv/image/upload/v1763536471/Copy_of_Screenshot_2025-07-31_113758_k0i2lb.png", title: "Gallery image 10" },
    { id: 11, src: "https://res.cloudinary.com/dhpmhhzhv/image/upload/v1763536470/Copy_of_Screenshot_2025-09-06_at_11.36.07_AM_bkq2qj.png", title: "Gallery image 11" },
    { id: 12, src: "https://res.cloudinary.com/dhpmhhzhv/image/upload/v1763536470/Copy_of_Screenshot_2025-09-06_at_11.36.08_AM_iczfdh.png", title: "Gallery image 12" },
    { id: 13, src: "https://res.cloudinary.com/dhpmhhzhv/image/upload/v1763536468/WhatsApp_Image_2025-11-07_at_22.29.33_1_f4t7vz.jpg", title: "Gallery image 13" }
  ]

  const videoRef = useRef(null)

  useEffect(() => {
    const el = videoRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return

    // Play when at least 40% of the video is visible
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.4) {
            // try to play, some browsers return a promise
            const p = el.play()
            if (p && typeof p.then === 'function') p.catch(() => {})
          } else {
            try { el.pause() } catch (e) {}
          }
        })
      },
      { threshold: [0, 0.25, 0.4, 0.75, 1] }
    )

    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <div className="min-h-screen bg-dark-cream text-dark-plum font-sans">
      {/* Featured video with themed header */}
      <section className="py-12">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center mb-8" data-aos="fade-up">
            <h2 className="text-3xl md:text-4xl font-extrabold text-dark-plum mb-2">Featured Video</h2>
            <p className="text-base md:text-lg text-primary-700 max-w-3xl mx-auto">Watch a short promo showcasing our work</p>
          </div>

          <div className="flex justify-center" data-aos="fade-up">
            <div className="relative w-full max-w-4xl rounded-xl shadow-2xl ring-1 ring-primary-200 overflow-hidden bg-white/80">
              <video
                ref={videoRef}
                src="https://res.cloudinary.com/dhpmhhzhv/video/upload/v1763536487/CMB_PROMO_VIDEO_b9jdpe.mp4"
                className="w-full h-72 md:h-96 object-cover"
                muted
                loop
                playsInline
              />

              <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                <div className="bg-dark-plum/60 rounded-full p-4 opacity-90">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-dark-cream" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery section */}
      <section className="py-12">
        <div className="container-custom">
          <div className="text-center mb-8" data-aos="fade-up">
            <div className="inline-block px-4 py-2 rounded-full bg-gradient-to-r from-primary-100 to-accent-100 text-dark-plum font-semibold">Gallery</div>
            <h3 className="text-3xl md:text-4xl font-bold text-dark-plum mt-4">Our Moments</h3>
            <p className="text-base text-primary-700 max-w-2xl mx-auto mt-2">A collection of moments from our chess education journey</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6" data-aos="fade-up">
            {galleryImages.map((image, idx) => (
              <figure key={image.id} className="relative group overflow-hidden rounded-xl bg-white shadow transition-shadow hover:shadow-2xl">
                <img
                  src={image.src}
                  alt={image.title}
                  loading="lazy"
                  className={`w-full h-64 sm:h-56 md:h-64 object-cover transition-transform duration-500 group-hover:scale-105`}
                />

                <figcaption className="absolute inset-0 flex items-end p-4">
                  { (image.headline || image.description) ? (
                    <div className="w-full bg-gradient-to-t from-dark-plum/80 to-transparent text-white p-4 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {image.headline && <h4 className="text-sm md:text-base font-semibold">{image.headline}</h4>}
                      {image.description && <p className="text-xs md:text-sm mt-1 opacity-90">{image.description}</p>}
                    </div>
                  ) : (
                    <div className="w-full bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 px-3 py-2 rounded">
                      <span className="text-sm text-white">{image.title}</span>
                    </div>
                  )}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default GalleryPage
