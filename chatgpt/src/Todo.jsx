import { useState } from "react";
import styles from './Todocss.module.css'
function Todo() {
  const [list, setList] = useState([]);
  const [show, setShow] = useState(false);
  const addItem=() => {
    const getvalue = document.getElementById("todo").value;
    if (getvalue !== "") {
      setList([...list, getvalue]);
      document.getElementById("todo").value = "";
    }
  };
  const delItem=(e)=>{
  const parentDiv = e.target.closest(`.${styles.newdiv}`);
  if (parentDiv) {
    parentDiv.remove();
  }
  }
  return (
    <div className={styles.maindiv}>
        <h4 style={{textAlign:"center"}}>TODO LIST</h4>
      <input id="todo" type="text" className={styles.inputbox} />
      <br />
      <button onClick={addItem} style={{marginRight:"8px"}}>Add</button>
      <button onClick={()=>setShow(true)}>Show</button>
      {show && list.map((item, i) => (
          <div key={i} className={styles.newdiv}>
             <p>{item}</p> 
            <button className={styles.delbtn} onClick={delItem}>Delete</button>
          </div>
        ))}
    </div>
  );
}
export default Todo;