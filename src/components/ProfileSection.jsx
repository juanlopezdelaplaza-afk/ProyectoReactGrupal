import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faGear } from '@fortawesome/free-solid-svg-icons'

import Logo from "./Logo.jsx";
import Button from "./Button.jsx";
import Tag from "./Tag.jsx";

import styles from "../styles/ProfileSection.module.css";

const settingsBtn = {
    text: <FontAwesomeIcon icon={ faGear } />,
    variant: "simple",
}

export default function ProfileSection({name, username, profileImg, tags, description, followers, following}) {
    const profileImgBtn = {
        text: <img src={profileImg} />,
        variant: "circular",
    }
    
    return(
        <section className={styles.profileSection}>
            <Logo />
            <div className={styles.profile}>
                <Button {...profileImgBtn}/>
                <div className={styles.profileInfo}>
                    <div className={styles.firstRow}>
                        <span><strong>{name}</strong></span>
                        <Button {...settingsBtn} />
                    </div>
                    <div className={styles.secondRow}>
                        <span>@{username}</span>
                        {tags && tags.map((t, i) => <Tag key={i} text={t}/>)}
                    </div>
                    <p>{description}</p>
                </div>
            </div>
            <div className={styles.follows}>
                <span>Seguidores: <span className={styles.accent}>{followers}</span></span>
                <span>Seguidos: <span className={styles.accent}>{following}</span></span>
            </div>
        </section>
    );
}