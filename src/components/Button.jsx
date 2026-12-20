import styles from "../styles/Button.module.css";

export default function Button({text, variant}) {
    return(
        <button className={styles[variant]}>{text}</button>
    );
    
}