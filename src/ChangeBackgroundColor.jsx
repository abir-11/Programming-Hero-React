import { useState } from "react";

export default function ChangeBackgroundColor(){
    const [color,setColor]=useState('');
    const red=()=>{
        setColor('red');
    }
    const blue=()=>{
        setColor('blue')
    }
    return(
        <div style={{backgroundColor:color,padding:"30px",border:"1px solid"}}>
           <button onClick={red}>Click</button>
           <button onClick={blue}>Click1</button>
        </div>
    )
}