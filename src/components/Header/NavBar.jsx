import { FiChevronDown } from 'react-icons/fi'

const items = [
  { label: 'Furniture', hasDropdown: true },
  { label: 'Lighting', hasDropdown: true },
  { label: 'Decoration', hasDropdown: true },
  { label: 'Cushions', hasDropdown: true },
  { label: 'Fabrics', hasDropdown: true },
  { label: 'Rugs' },
  { label: 'Curtains' },
  { label: 'Upholstery' },
  { label: 'Wallpapers' },
  { label: 'Flooring' },
  { label: 'Catalogues' },
  { label: 'Photo Gallery' },
  { label: 'Blog' },
  { label: 'SALE' },
]

function NavBar() {
  return (
    <nav className="hd-navbar">
      <div className="hd-container">
        <ul className="hd-nav">
          {items.map((item) => (
            <li key={item.label} className="hd-nav__item">
              <a href="#" className="hd-nav__link">
                <span>{item.label}</span>
                {item.hasDropdown && <FiChevronDown className="hd-nav__chev" />}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}

export default NavBar


