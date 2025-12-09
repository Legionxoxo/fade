import { nanoid } from "nanoid";
import { useEffect, useState } from "react";

const ZOO = [
    "Judy_Hopps",
    "Nick_Wilde",
    "Chief_Bogo",
    "Bellwether",
    "Mayor_Lionheart",
    "Clawhauser",
    "Finnick",
    "Mr._Big",
    "Flash",
    "Yax",
    "Bonnie_Hopps",
    "Stu_Hopps",
    "Gideon_Grey",
];

const STORAGE_KEY = "chat_username";

const generateUsername = () => {
    const word = ZOO[Math.floor(Math.random() * ZOO.length)];
    return `icognito-${word}-${nanoid(5)}`;
};

export const useUsername = () => {
    const [username, setUsername] = useState("");
    useEffect(() => {
        const main = () => {
            const stored = localStorage.getItem(STORAGE_KEY);

            //check if username existed and stored in local storage -> set it
            if (stored) {
                setUsername(stored);
                return;
            }

            const generated = generateUsername();
            localStorage.setItem(STORAGE_KEY, generated);
            setUsername(generated);
        };

        main();
    }, []);

    return { username };
};
