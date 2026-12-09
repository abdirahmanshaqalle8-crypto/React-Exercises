import { useContext } from "react";
import LanguageContext from "./LanguageContext";

function Greeting() {
    const language = useContext(LanguageContext);

    const messages = {
        en: "Hello!",
        es: "¡Hola!",
    }

    const style = {
        textAlign: language === "en" ? "Left" : "center",
        marginTop: "20px",
        padding: "10px",
        fontSize: "24px",
        color: language === "en" ? "red" : "green",
    };

    return <h1 style={style}>{messages[language]}</h1>;
}

export default Greeting;    