import "../styles/Header.css"
import Logo from "./Logo"
import Nav from "./Nav"

function Header()
{
    return <div className='headerStyle'>
                <div className="logo">
                    <Logo />
                </div>
                <div className="nav">
                    <Nav />
                </div>
            </div>
}

export default Header;