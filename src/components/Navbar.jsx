
const Navbar = () => {
  const links = [
    { label: 'Residences', href: '#tour' },
    { label: 'Buy', href: '#residences' },
    { label: 'Rent', href: '#residences' },
    { label: 'Sell with us', href: '#contact' },
  ]

  return (
    <header
      className="nav"
      data-glass
      data-glass-refraction="80"
      data-glass-depth="20"
      data-glass-dispersion="50"
      data-glass-frost="32"
    >
      <a href="#hero" className="brand" aria-label="Heaven Hub home">
        HEAVEN HUB
      </a>

      <nav className="nav__links">
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="nav__link"
          >
            {link.label}
          </a>
        ))}
      </nav>

      <a href="#contact" className="cta">
        Book a viewing
        <span className="cta__icon" aria-hidden="true">
          ↗
        </span>
      </a>

      <button
        className="menu-btn"
        type="button"
        aria-label="Open menu"
        aria-expanded="false"
      >
        <span />
        <span />
      </button>

      <nav className="mobile-menu" id="mobile-menu" hidden>
        {links.map((link) => (
          <a key={link.label} href={link.href}>
            {link.label}
          </a>
        ))}
        <a href="#contact">Book a viewing</a>
      </nav>
    </header>
  )
}

export default Navbar
