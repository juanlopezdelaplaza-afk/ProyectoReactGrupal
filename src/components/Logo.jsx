import favicon from "../../public/favicon.svg"
import "../styles/Logo.css"

function Logo()
{
    return (
        <div className='logoContainer'>
            <img className='logoImage' src={favicon} alt="Logo Nombre Provisional" />
            <h2 className='logoName'>Nombre Provisional</h2>
        </div>
    )
}

export default Logo