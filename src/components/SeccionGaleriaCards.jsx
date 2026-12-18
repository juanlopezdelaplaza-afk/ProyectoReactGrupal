import { useEffect, useState } from "react";
import CardsImage from "./CardsImage";
import styles from "../styles/SeccionGaleriaCards.module.css";
function SeccionGaleriaCards() {
  const [images, setImages] = useState([]);
  useEffect(() => {
    fetch("/src/data/imagenes.json")
      .then((response) => response.json())
      .then((data) => setImages(data.images))
      .catch((error) => console.error("Error fetching images:", error));
  }, []);
  return (
    <>
      <div className={styles["seccion-galeria-cards"]}>
        
          {images.map((image) => (
            <CardsImage
              key={image.id}
              imagenSrc={image.url}
              alt={image.description}
            />
          ))}
      </div>
    </>
  );
}

export default SeccionGaleriaCards;
