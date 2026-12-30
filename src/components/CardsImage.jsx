import  '../styles/CardsImage.css'
import { useNavigate } from "react-router-dom";
function CardsImage({ imagenSrc, alt , titulo,UserName, datos}) {
    const navigate = useNavigate();

     const irAPostDetallado = () => {
    // Lo envías dentro de la propiedad "state"
        navigate("/PostDetallado", { state: { datos: datos} });
    };

    return (
        <>
        <div className="cardbodyImagen" onClick={irAPostDetallado} >
            <div className='HeaderCardImagen'>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-image" viewBox="0 0 16 16">
                    <path d="M6.002 5.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0"/>
                    <path d="M2.002 1a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V3a2 2 0 0 0-2-2zm12 1a1 1 0 0 1 1 1v6.5l-3.777-1.947a.5.5 0 0 0-.577.093l-3.71 3.71-2.66-1.772a.5.5 0 0 0-.63.062L1.002 12V3a1 1 0 0 1 1-1z"/>
                </svg>

                <div className='textHeaderCardText'>
                    <div>
                        {UserName}
                    </div>
                    <div>
                        {titulo}
                    </div>
                    
                </div>
            </div>
            <div className='SeccionImagenCardImagen'>
                <img src={imagenSrc} alt={alt} />
            </div>    
        </div>
        
        </>
      );
}

export default CardsImage;

    // import { useEffect, useState } from 'react'
    // const  [noEscondido, setNoEscondido] = useState("")

    // console.log(datos)
    // useEffect(() => {
    //     console.log("noEscondido changed:" + noEscondido);
    // }, [noEscondido])

// onClick={()=>noEscondido == "noEscondido" ? setNoEscondido("") : setNoEscondido("noEscondido")}
{/* <button onClick={irAPaginaB}>Ir a post</button> */}
{/* <div className={"cardInspecionar " + (noEscondido)} >
   <div className='bodyDetalle'>
       <button onClick={()=>setNoEscondido("")} className="closeButton" >X</button>
       <img src={imagenSrc} alt={alt} />
       <div className='descripcionDetalle'>
           {descripcion}
       </div>
   </div>
   
/div> */}