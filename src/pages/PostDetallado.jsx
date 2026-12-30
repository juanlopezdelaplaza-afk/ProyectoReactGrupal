import { useLocation } from "react-router-dom";
import CardComentario from "../components/CardComentario";
import style from "../styles/PostDetallado.module.css";
function PostDetallado() {
  const location = useLocation();
  const datos = location.state?.datos;

  const abrirPdf = () => {
    window.open(
      datos.contenidoMultimedia.urlTexto,
      "_blank",
      "noopener,noreferrer",
    );
  };

  console.log("POSTDETALLADO:  " + datos.contenidoMultimedia.urlTexto);
  return (
    <>
      <div className={style["bodyPostDetalle"]}>
        <section className={style["corePostDetall"]}>
          <div className={style["infoAutorPostDetalle"]}>
            <div className={style["imagenUserPost"]}></div>
            <div className={style["nameUserPost"]}>{datos.nameUser}</div>
          </div>

          <div className={style["seccionMultimedia"]}>
            {datos.contenidoMultimedia?.urlImagen && (
              <div>
                <img
                  className={style["imagenUsadasDetallePost"]}
                  src={datos.contenidoMultimedia.urlImagen}
                  alt={datos.titulo}
                />
              </div>
            )}

            {datos.contenidoMultimedia?.urlTexto && (
              <div>
                <p className={style["textoMultimedia"]}>
                  <button onClick={abrirPdf}> Leerlo </button>
                </p>
              </div>
            )}

            {datos.contenidoMultimedia?.urlAudio && (
              <div>
                <audio src={datos.contenidoMultimedia.urlAudio} controls />
              </div>
            )}

            {datos.contenidoMultimedia?.urlVideo && (
              <div>
                <video src={datos.contenidoMultimedia.urlVideo} controls />
              </div>
            )}
          </div>
          <div className={style["detallesPost"]}>
            <div>
              <div className={style["tituloPostDetalle"]}>{datos.titulo}</div>
              <div className={style["descripcionPostDetalle"]}>
                {datos.description}
              </div>
            </div>
            <div className={style["stadsPostDetalle"]}>
              <div>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  fill="currentColor"
                  class="bi bi-heart-fill"
                  viewBox="0 0 16 16"
                >
                  <path
                    fill-rule="evenodd"
                    d="M8 1.314C12.438-3.248 23.534 4.735 8 15-7.534 4.736 3.562-3.248 8 1.314"
                  />
                </svg>{" "}
                {datos.likes}
              </div>
              <div>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  fill="currentColor"
                  class="bi bi-repeat"
                  viewBox="0 0 16 16"
                >
                  <path d="M11 5.466V4H5a4 4 0 0 0-3.584 5.777.5.5 0 1 1-.896.446A5 5 0 0 1 5 3h6V1.534a.25.25 0 0 1 .41-.192l2.36 1.966c.12.1.12.284 0 .384l-2.36 1.966a.25.25 0 0 1-.41-.192m3.81.086a.5.5 0 0 1 .67.225A5 5 0 0 1 11 13H5v1.466a.25.25 0 0 1-.41.192l-2.36-1.966a.25.25 0 0 1 0-.384l2.36-1.966a.25.25 0 0 1 .41.192V12h6a4 4 0 0 0 3.585-5.777.5.5 0 0 1 .225-.67Z" />
                </svg>{" "}
                {datos.rt}
              </div>
              <div>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  fill="currentColor"
                  class="bi bi-chat"
                  viewBox="0 0 16 16"
                >
                  <path d="M2.678 11.894a1 1 0 0 1 .287.801 11 11 0 0 1-.398 2c1.395-.323 2.247-.697 2.634-.893a1 1 0 0 1 .71-.074A8 8 0 0 0 8 14c3.996 0 7-2.807 7-6s-3.004-6-7-6-7 2.808-7 6c0 1.468.617 2.83 1.678 3.894m-.493 3.905a22 22 0 0 1-.713.129c-.2.032-.352-.176-.273-.362a10 10 0 0 0 .244-.637l.003-.01c.248-.72.45-1.548.524-2.319C.743 11.37 0 9.76 0 8c0-3.866 3.582-7 8-7s8 3.134 8 7-3.582 7-8 7a9 9 0 0 1-2.347-.306c-.52.263-1.639.742-3.468 1.105" />
                </svg>{" "}
                {Array.isArray(datos.comentarios)
                  ? datos.comentarios.length
                  : 0}
              </div>
            </div>
          </div>
        </section>

        <section className={style["seccionComentarios"]}>
          {datos.comentarios.map((comentario) => (
            <CardComentario
              key={comentario.id}
              userComent={comentario.userComent}
              comentario={comentario.comentario}
              likes={comentario.likes}
            />
          ))}
        </section>
      </div>
    </>
  );
}

export default PostDetallado;
