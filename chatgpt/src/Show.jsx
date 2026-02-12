import { useState } from "react";
function Show() {
    const [show, setShow] = useState("password");
    const ShowDiv={
      border:"1px solid black",
        backgroundColor:"Yellow",
        height:"150px",
        width:"200px",
        marginLeft:"540px",
        borderRadius:"8px",
        padding:"40px",
        marginBottom:"10px",
        textAlign:"center"
    }
   const Passbox={
     height:"30px",
     borderRadius:"5px"
   }
       const Mybutton={
        borderRadius:"5px",
        padding:"4px",
        backgroundColor:"orange",
        marginRight:"20px",
        width:"70px",
       marginTop:"25px",
       color:"black"
    }
  return (
    <div style={ShowDiv}>
      <h1 style={{fontSize:"20px", color:"black"}}>PASSWORD</h1>
      <input type={show} placeholder="Enter password" style={Passbox} />
      <br />
      <button onClick={()=> setShow("text")} style={Mybutton}>Show</button>
      <button onClick={()=> setShow("password")} style={Mybutton}>Hide</button>
    </div>
  );
}

export default Show;