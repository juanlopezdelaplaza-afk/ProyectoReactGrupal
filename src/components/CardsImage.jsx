import  '../styles/CardsImage.css'
import { useEffect, useState } from 'react'
function CardsImage({ imagenSrc, alt }) {
    const  [noEscondido, setNoEscondido] = useState("")
    useEffect(() => {
        console.log("noEscondido changed:" + noEscondido);
    }, [noEscondido])
    return (
        <>
        <div className="card-body" >
            <button onClick={()=>noEscondido == "noEscondido" ? setNoEscondido("") : setNoEscondido("noEscondido")} >
                <img src={imagenSrc} alt={alt} />
            </button>
            <div className={"cardInspecionar " + (noEscondido)} >
                <button onClick={()=>setNoEscondido("")} >X</button>
                <img src={imagenSrc} alt={alt} />
            </div>
        </div>
        
        
        </>
      );
}

export default CardsImage;