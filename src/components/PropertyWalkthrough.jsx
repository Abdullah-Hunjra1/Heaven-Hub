
const PropertyWalkthrough = () => {
  const beats = [
    { at: 0, position: 'intro', eyebrow: '01 — THE RESIDENCE', title: 'Casa Pietra', subtitle: 'A coastal home, reimagined.' },
    { at: 1, position: 'left', eyebrow: '02 — LIVING', title: 'Room to breathe.', subtitle: 'Open spaces framed by the Pacific.' },
    { at: 2, position: 'right', eyebrow: '03 — DINING', title: 'Gather beautifully.', subtitle: 'Designed for moments worth sharing.' },
    { at: 3, position: 'low-left', eyebrow: '04 — KITCHEN', title: 'Craft meets function.', subtitle: 'Every detail thoughtfully considered.' },
    { at: 4, position: 'low-right', eyebrow: '05 — PRIMARY SUITE', title: 'Your private retreat.', subtitle: 'Quiet luxury, with an ocean view.' },
    { at: 5, position: 'left', eyebrow: '06 — OCEAN BALCONY', title: 'Closer to the horizon.', subtitle: 'The Pacific, just beyond your door.' },
    { at: 6, position: 'right', eyebrow: '07 — BATH', title: 'A moment of calm.', subtitle: 'A sanctuary shaped by natural materials.' },
    { at: 7, position: 'end', eyebrow: '08 — THE TERRACE', title: 'Life at its finest.', subtitle: 'Discover Casa Pietra.' },
  ]

  return (
    <section className="tour" id="tour" data-frames="421" data-version="1">
      <div className="tour__sticky">
        <canvas className="tour__canvas" />

        <img
          className="tour__poster"
          src="/assets/tour/poster.webp"
          alt=""
        />

        <div className="tour__shade" />

        <ol className="tour__beats">
          {beats.map((beat) => (
            <li
              className={`beat beat--${beat.position}`}
              data-at={beat.at}
              key={beat.at}
            >
              <span className="beat__eyebrow">
                {beat.eyebrow}
              </span>

              <h2 className={`beat__title ${beat.at === 0 ? 'beat__title--xl' : ''}`}>
                {beat.title}
              </h2>

              <p className="beat__sub">
                {beat.subtitle}
              </p>

              {beat.position === 'end' && (
                <a href="#contact" className="beat__cta">
                  Book a private viewing ↗
                </a>
              )}
            </li>
          ))}
        </ol>

        <div className="tour__progress">
          <span className="tour__progress-fill" />
          <span className="tour__dot" />
        </div>
      </div>
    </section>
  )
}

export default PropertyWalkthrough
