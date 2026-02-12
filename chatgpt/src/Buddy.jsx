import { useState } from "react";
function Buddy(){
    const [count,setCount]=useState(0);
    const Mydiv={
        border:"1px solid black",
        backgroundColor:"Indigo",
        height:"300px",
        width:"350px",
        textAlign:"center",
        marginLeft:"500px",
        borderRadius:"8px"
    }
    const Mybutton={
        borderRadius:"5px",
        padding:"4px",
        backgroundColor:"red",
        marginRight:"20px",
        height:"50px"
    }
    return(
        <>
        <div style={Mydiv}>
           <h1>Counter app</h1>
        <h2>{count}</h2>
        <button onClick={()=>setCount(count+1)} style={Mybutton}>Increment +</button>
           <button onClick={()=>setCount(count-1)} style={Mybutton}>Decrement -</button>
        </div>
        </>
    )
}
export default Buddy;