import './Header.css'
import TopBar from './TopBar'
import MainBar from './MainBar'
import NavBar from './NavBar'

function Header() {
  return (
    <header className="hd-header">
      <TopBar />
      <MainBar />
      <NavBar />
    </header>
  )
}

export default Header


