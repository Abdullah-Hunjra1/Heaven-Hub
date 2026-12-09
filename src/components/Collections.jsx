
const Collections = () => {
  const collections = ['Villas', 'Penthouses', 'Estates']

  return (
    <div className="index" id="residences" data-reveal>
      {collections.map((item, index) => (
        <a
          href="#tour"
          className="index__row"
          key={item}
          data-glass
          data-glass-refraction="80"
          data-glass-depth="20"
          data-glass-dispersion="50"
          data-glass-frost="32"
        >
          <span className="index__num">
            {String(index + 1).padStart(2, '0')}
          </span>
          <span className="index__label">{item}</span>
        </a>
      ))}
    </div>
  )
}

export default Collections
