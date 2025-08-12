import { FiUser, FiShoppingBag, FiSearch } from 'react-icons/fi'

function MainBar() {
  return (
    <div className="hd-mainbar">
      <div className="hd-container hd-mainbar__inner">
        <a href="#" className="hd-logo" aria-label="Home Decor">
          <img src="src/assets/img/logo.png" alt="Home Decor" />
        </a>

        <div className="hd-actions">
          <button className="hd-iconbtn" aria-label="Account">
            <FiUser />
          </button>
          <button className="hd-iconbtn hd-cart" aria-label="Cart">
            <FiShoppingBag />
            <span className="hd-badge">0</span>
          </button>
          <button className="hd-iconbtn" aria-label="Search">
            <FiSearch />
          </button>
        </div>
      </div>
    </div>
  )
}

export default MainBar


