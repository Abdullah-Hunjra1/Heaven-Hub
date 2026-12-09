
const FeaturedResidence = () => {
  return (
    <section className="foot" id="contact">
      <div
        className="feature"
        data-reveal
        data-glass
        data-glass-refraction="80"
        data-glass-depth="20"
        data-glass-dispersion="50"
        data-glass-frost="32"
      >
        <span className="feature__eyebrow">
          <span className="feature__live" />
          Featured residence
        </span>

        <h2 className="feature__name">Casa Pietra</h2>

        <p className="feature__place">
          Laguna Beach, California
        </p>

        <div className="feature__specs">
          <span>5 Bedrooms</span>
          <span>6 Bathrooms</span>
          <span>6,420 Sq Ft</span>
        </div>

        <div className="feature__foot">
          <span className="feature__price">$11,850,000</span>
          <a href="#tour" className="feature__go">
            Explore ↗
          </a>
        </div>
      </div>

      <div className="lede" data-reveal>
        <p>
          Architecture shaped by the coastline.
          A private residence designed for extraordinary living.
        </p>

        <a href="#tour" className="lede__link">
          Discover more ↗
        </a>
      </div>
    </section>
  )
}

export default FeaturedResidence
