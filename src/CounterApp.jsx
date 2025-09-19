import { useState } from "react";

export default function CounterApp(){
    const [count,setCount]=useState(0);
    const increase=()=>{
        setCount(count+1);
        
    }
    const decrise=()=>{
        setCount(count-1);
    }
    return(
        <div>
         <p>coutn:{count}</p>
         <button onClick={increase}>Click</button>
         <button onClick={decrise}>Click</button>

        </div>
    )
}