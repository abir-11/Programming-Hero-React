import { useState } from "react";

export default function DarkLightMode(){
    const [dark, setDark] = useState(false);

  let theme = {
    backgroundColor: dark ? "#333" : "#fff",
    color: dark ? "#fff" : "#000",
    padding: "20px",
  };

  return (
    <div style={theme}>
      <p>{dark ? "Dark Mode" : "Light Mode"}</p>
      <button onClick={() => setDark(!dark)}>Toggle Theme</button>
    </div>
  );
}