import { useState } from "react"


export default function HideShow(){
    const [show,setShow]=useState(false);

    return(
    <div>
         <input type={show?"text": "password" } placeholder="Enter Your PassWord" />
        <button onClick={()=>setShow(!show)}>{show?"hide":"Show"}</button>
    </div>
    )
}