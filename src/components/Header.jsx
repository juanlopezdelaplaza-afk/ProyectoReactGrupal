import "../styles/Header.css"
import Logo from "./Logo"
import Nav from "./Nav"

function Header()
{
    return <div className='headerStyle'>
                <Logo />
                <Nav />
            </div>
}

export default Header;