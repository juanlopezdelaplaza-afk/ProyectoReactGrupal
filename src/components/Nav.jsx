import { FaBell } from "react-icons/fa";
import { IoHomeSharp } from "react-icons/io5";
import { TbMailFilled } from "react-icons/tb";
import "../styles/Nav.css"

function Nav() 
{
    return (
    <>
        <div className="mobile">
            <FaBell />
            <IoHomeSharp />
            <TbMailFilled />
        </div>
        <div className="pc">
            <p>Home</p>
            <p>Explorar</p>
            <p>Hilos</p>
            <p>Comisiones</p>
            <div className="icons">
                <FaBell />
                <TbMailFilled />
            </div>
        
        </div>
    </>   
    ) 
}

export default Nav