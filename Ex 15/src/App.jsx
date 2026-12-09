import { useState } from "react";
import LanguageContext from "./LanguageContext";
import Greeting from "./Greeting";


function App() {
  const [language, setLanguage] = useState("en");

  const toggleLanguage = () => {
  setLanguage((Lang) => (Lang === "en" ? "es" : "en"));
}

  return (
    <LanguageContext.Provider value={language}> 
    <button onClick={toggleLanguage} style={{ marginTop: "20px", padding: "10px", }}>
      Switch to {language === "en" ? "Spanish" : "English"}
    </button>
    <Greeting />
    </LanguageContext.Provider>
  )
}

export default App;