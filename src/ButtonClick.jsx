import { useState } from "react"

export default function ButtonClick(){
    const [count,setCount]=useState(0);
    const handleClick=()=>{
        setCount(count+1);
    }
    return(
         <div>
             <p>click:{count}</p>
          <button onClick={handleClick}>Click</button>
         </div>
    )
}