import { useState, useEffect } from "react";

import ProfileSection from "../components/ProfileSection.jsx";

const usersURL = "src/data/users.json";

export default function ProfilePage() {
    const [userId, setUserId] = useState(1);
    const [user, setUser] = useState({});

    useEffect(() => {
        async function fetchData() {
            try {
                const res = await fetch(usersURL);
                const data = await res.json();
                setUser(data.filter(u => u.id === userId)[0]);
                console.log(user)
            } catch(err) {
                return console.error(err);
            } 
        }

        fetchData();

    }, [userId]);

    return(
        <>
            <ProfileSection {...user} />
            <div>NAVBAR</div>
            <div>CONTENT</div>
            <div>NAVBAR</div>
        </>
    );
}