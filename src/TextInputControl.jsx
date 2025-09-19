import { useState } from "react";

export default function TextInputControl(){
   const [text, setText] = useState("");

  return (
    <div>
        <input type="text" value={text} onChange={(e)=>setText(e.target.value)} />
      
      <p>You typed: {text}</p>
      <p>Length:{text.length}</p>
    </div>
  );
}