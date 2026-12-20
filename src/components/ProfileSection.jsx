import Logo from "./Logo.jsx";
import Button from "./Button.jsx";
import Tag from "./Tag.jsx";

const profile = {
    name: "Bingo",
    username: "bingodestroyer",
    tags: ["Actor", "Writer"],
    description: "Me gustan los perritos",
    followers: 4,
    following: 5,
}

import styles from "../styles/ProfileSection.module.css";

const profileImgBtn = {
    text: <img src="src\assets\177AC4CC6371913444F47E6FFF5ECA75E53DB322.png"/>,
    variant: "circular",
}
const settingsBtn = {
    text: "⚙️",
    variant: "simple",
}

export default function ProfileSection({name, username, tags, description, followers, following}) {
    return(
        <section className={styles.profileSection}>
            <Logo />
            <div className={styles.profile}>
                <Button {...profileImgBtn}/>
                <div className={styles.profileInfo}>
                    <div className={styles.firstRow}>
                        <span><strong>{profile.name}</strong></span>
                        <Button {...settingsBtn} />
                    </div>
                    <div className={styles.secondRow}>
                        <span>@{profile.username}</span>
                        {profile.tags.map(t => <Tag tag={t}/>)}
                    </div>
                    <p>{profile.description}</p>
                </div>
            </div>
            <div className={styles.follows}>
                <span>Seguidores: <span className={styles.accent}>{profile.followers}</span></span>
                <span>Seguidos: <span className={styles.accent}>{profile.following}</span></span>
            </div>
            <nav>NAVIGATION</nav>
        </section>
    );
}