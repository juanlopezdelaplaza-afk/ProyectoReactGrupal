
function PostDetallado({
  NombreUser,
  comentarios,
  titulo,
  detalle,
  Multimedias,
  likes,
  rt,
}) {


  return (
    <>
      <div className="bodyPostDetalle">
        <section className="corePostDetall">
          <div className="infoAutorPostDetalle">
            <div>imagenUser</div>
            <div>{NombreUser}</div>
          </div>
          <div className="seccionMultimedia">
            {Multimedias?.urlImagen && (
              <img
                src={Multimedias.urlImagen}
                alt={titulo}
              />
            )}

            {Multimedias?.urlTexto && (
              <p className="textoMultimedia">{Multimedias.urlTexto}</p>
            )}

            {Multimedias?.urlAudio && (
              <audio src={Multimedias.urlAudio} controls />
            )}

            {Multimedias?.urlVideo && (
              <video src={Multimedias.urlVideo} controls />
            )}
          </div>
          <div className="detallesPost">
            <div>
              <div className="tituloPostDetalle">{titulo}</div>
              <div className="descripcionPostDetalle">{detalle}</div>
            </div>
            <div>
                <div>likes: {likes}</div>
                <div>rt: {rt}</div>
                <div>comentarios: {Array.isArray(comentarios) ? comentarios.length : 0}</div>
            </div>
          </div>
        </section>

        <section className="seccionComentarios">
           
            {comentarios.map((comentario) => (
                <div>
                    <div> lo escribio {comentario.userComent} </div>
                    <div>{comentario.comentario}</div>
                </div>
            ))}

        </section>
      </div>
    </>
  );
}

export default PostDetallado;
