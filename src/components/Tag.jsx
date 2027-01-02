import styles from "../styles/Tag.module.css"

export default function Tag({text}) {
    return(
        <span className={styles.tag}>{text}</span>
    );
}