import { FiPhone, FiMapPin } from 'react-icons/fi'

function TopBar() {
  return (
    <div className="hd-topbar">
      <div className="hd-container hd-topbar__inner">
        <div className="hd-topbar__left">
          <span className="hd-topbar__item">
            <FiPhone />
            <span>+62 81806040506</span>
          </span>
          <span className="hd-topbar__item">
            <FiMapPin />
            <span>Location</span>
          </span>
        </div>
        <div className="hd-topbar__right">
          <select className="hd-select">
            <option value="en">English</option>
            <option value="id">Indonesia</option>
          </select>
        </div>
      </div>
    </div>
  )
}

export default TopBar


