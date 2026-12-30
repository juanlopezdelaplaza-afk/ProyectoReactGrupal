import "../styles/CardAudio.css";
import { useNavigate } from "react-router-dom";

function CardAudio({ imagenSrc, titulo, UserName, datos }) {
  const navigate = useNavigate();


  const irAPostDetallado = () => {
    // Lo envías dentro de la propiedad "state"
    navigate("/PostDetallado", { state: { datos: datos } });
  };


  console.log(imagenSrc)
  return (
    <>
      <div className="cardbodyAudio">
        <div className="HeaderCardAudio" onClick={irAPostDetallado}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            fill="currentColor"
            class="bi bi-music-note"
            viewBox="0 0 16 16"
          >
            <path d="M9 13c0 1.105-1.12 2-2.5 2S4 14.105 4 13s1.12-2 2.5-2 2.5.895 2.5 2" />
            <path fill-rule="evenodd" d="M9 3v10H8V3z" />
            <path d="M8 2.82a1 1 0 0 1 .804-.98l3-.6A1 1 0 0 1 13 2.22V4L8 5z" />
          </svg>

          <div className="textHeaderCardAudio">
            <div>{UserName}</div>
            <div>{titulo}</div>
          </div>
        </div>
        {imagenSrc!== ""  &&
            <div className="SeccionImagenCardAudio">
                <img src={imagenSrc} alt={datos.description} />
            </div>
        }
        <div className="EscucharAudio">
            <audio src={datos.contenidoMultimedia.urlAudio} controls />
        </div>

      </div>
    </>
  );
}

export default CardAudio;
