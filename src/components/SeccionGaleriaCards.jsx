import { useEffect, useState } from "react";
import CardsImage from "./CardsImage";
import styles from "../styles/SeccionGaleriaCards.module.css";
import CardText from "./CardText";
import CardAudio from "./CardAudio";
function SeccionGaleriaCards() {
  const [datos, setDatos] = useState([]);
  useEffect(() => {
    fetch("/src/data/imagenes.json")
      .then((response) => response.json())
      .then((data) => {
        setDatos(data.Post);
      })
      .catch((error) => console.error("Error fetching images:", error));
  }, []);
  return (
    <>

      <div className={styles["seccion-galeria-cards"]}>
        {/* {datos.map((dato) => 
          <PostDetallado 
          key= {dato.id}
          NombreUser= {dato.nameUser}
          comentarios={dato.comentarios}
          titulo={dato.titulo}
          detalle={dato.description}
          // Multimedias={dato.contenidoMultimedia}
          likes={dato.likes}
          rt={dato.rt}
        />
        )} */}
      
        {datos.map((dato) =>
          dato.tipo === "Imagen" ? (
            <div>
              <CardsImage
                key={dato.id}
                imagenSrc={dato.contenidoMultimedia.urlImagen}
                alt={dato.description}
                titulo={dato.titulo}
                UserName={dato.nameUser}
                datos={dato}
              />
            </div>
          ) : dato.tipo === "Texto" ? (
            <div>

              <CardText
                key={dato.id}
                texto={dato.description}
                imagenSrc={dato.contenidoMultimedia.urlImagen}
                titulo={dato.titulo}
                UserName={dato.nameUser}
                datos={dato}
              />
            </div>
          ) : dato.tipo === "Audio" ? (
            <div>

              <CardAudio
                key={dato.id}
                texto={dato.description}
                imagenSrc={dato.contenidoMultimedia.urlImagen}
                titulo={dato.titulo}
                UserName={dato.nameUser}
                datos={dato}
              />
            </div>
          ):<p> nada</p>
        )}

      </div>
    </>
  );
}

export default SeccionGaleriaCards;
