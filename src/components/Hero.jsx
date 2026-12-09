/* eslint-disable react/prop-types */


const Hero = ({ children }) => {
  const letters = ['H', 'E', 'A', 'V', 'E', 'N']

  return (
    <section className="hero" id="hero">
      <div className="stage stage--bg" aria-hidden="true">
        <img
          className="stage__img"
          src="/assets/house-bg.webp"
          alt=""
          draggable="false"
        />
      </div>

      <h1 className="wordmark" aria-label="Heaven">
        <span className="wordmark__line">
          {letters.map((letter, index) => (
            <span
              className="wordmark__char"
              style={{ '--i': index }}
              key={index}
              aria-hidden="true"
            >
              {letter}
            </span>
          ))}
        </span>
      </h1>

      <div className="stage stage--fg" aria-hidden="true">
        <img
          className="stage__img"
          src="/assets/house-fg.webp"
          alt=""
          draggable="false"
        />
      </div>

      <div className="hero__shade" />

      {children}
    </section>
  )
}

export default Hero