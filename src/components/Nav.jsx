import { FaBell } from "react-icons/fa";
import { IoHomeSharp } from "react-icons/io5";
import { TbMailFilled } from "react-icons/tb";
import Button from "./Button"
import "../styles/Nav.css"

function Nav() 
{
    return (
    <>
        <div className="mobile">
            <Button text={ <FaBell />} variant={"simple"} />
            <Button text={ <IoHomeSharp />} variant={"simple"} />
            <Button text={ <TbMailFilled />} variant={"simple"} />
        </div>
        <div className="pc">
            <Button text={"Home"} variant={"rectangular"} />
            <Button text={"Explorar"} variant={"rectangular"} />
            <Button text={"Hilos"} variant={"rectangular"} />
            <Button text={"Comisiones"} variant={"rectangular"} />
            <div className="icons">
                <Button text={ <FaBell />} variant={"simple"} />
                <Button text={ <TbMailFilled />} variant={"simple"} />
            </div>
        
        </div>
    </>   
    ) 
}

export default Nav