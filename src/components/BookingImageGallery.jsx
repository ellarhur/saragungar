import React, { useEffect } from 'react'

const instagramPosts = [
  'https://www.instagram.com/p/DgqY67miCkSpkm9DsH1Z-hOBkuhXA9dkCyV4sU0/',
  'https://www.instagram.com/p/DgqbYfNCDnftqW9BUJnr0yDcL8aTdIyV5oH6wM0/',
  'https://www.instagram.com/p/DgqYJ0UiLKV8QSHVAGAN4HJcZKL-q4R2TtkIUo0/',
]

export default function BookingImageGallery() {
  useEffect(() => {
    const processEmbeds = () => window.instgrm?.Embeds?.process()
    const existingScript = document.querySelector(
      'script[data-instagram-embed-script]',
    )

    if (window.instgrm?.Embeds) {
      processEmbeds()
      return
    }

    const script = existingScript ?? document.createElement('script')
    script.addEventListener('load', processEmbeds)

    if (!existingScript) {
      script.src = 'https://www.instagram.com/embed.js'
      script.async = true
      script.dataset.instagramEmbedScript = 'true'
      document.body.appendChild(script)
    }

    return () => script.removeEventListener('load', processEmbeds)
  }, [])

  return (
    <div className="page-container page-container--gallery">
      <img
        className="booking-gallery__title"
        src="/images/halldiguppdaterad.png"
        alt="Håll dig uppdaterad, följ mig på Instagram!"
      />

      <section className="booking-gallery" id="booking-gallery">
        <a
          className="booking-gallery__profile"
          href="https://www.instagram.com/saragungar/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img
            className="booking-gallery__profile-avatar"
            src="/images/profilepic.png"
            alt=""
          />
          <span className="booking-gallery__profile-info">
            <span className="booking-gallery__profile-name">
              @saragungar - Sara Freij Hummerdahl
            </span>
            <span className="booking-gallery__profile-description">
              Personlig coachning på fiol - Till Dig som vill plocka upp fiolen
              igen och hitta tillbaka till spelglädjen 🎻✨
            </span>
          </span>
        </a>

        <div className="booking-gallery__row">
          {instagramPosts.map((url) => (
            <article className="booking-gallery__item" key={url}>
              <blockquote
                className="instagram-media"
                data-instgrm-permalink={url}
                data-instgrm-version="14"
              >
                <a href={url} target="_blank" rel="noopener noreferrer">
                  Visa inlägget på Instagram
                </a>
              </blockquote>
              <a
                className="booking-gallery__post-link"
                href={url}
                target="_blank"
                rel="noopener noreferrer"
              >
                Gå till inlägget
              </a>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
