import { useEffect, useState } from "react";
import CardsImage from "./CardsImage";
import styles from "../styles/SeccionGaleriaCards.module.css";
import CardText from "./CardText";
import PostDetallado from "./PostDetallado";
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
    console.log(datos)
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


        
          {datos.map((dato) => (
            (dato.tipo === "Imagen" ? (
              <CardsImage
                key={dato.id}
                imagenSrc={dato.contenidoMultimedia.urlImagen}
                alt={dato.description}
                titulo={dato.titulo}
                UserName={dato.nameUser}
                descripcion={dato.description}

              />
            ):(
              <CardText
                key={dato.id}
                texto={dato.description}
                imagenSrc={dato.contenidoMultimedia.urlImagen}
                titulo={dato.titulo}
                descripcion={dato.description}
                UserName={dato.nameUser}
              />
            )
          )
          ))}

      </div>
    </>
  );
}

export default SeccionGaleriaCards;
