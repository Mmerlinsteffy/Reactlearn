import styles from './Navstyle.module.css'
function Navplace(){
    return(
        <>
        <nav className={styles.navhead}>
         <img src="../src/assets/logo.png" alt="logo" style={{height:"120px"}}/>
         <div className={styles.info}>
            <div>Home</div>
            <div>About</div>
            <div>Project</div>
            <div>Contact</div>
         </div>
        </nav>
        </>
    )
}
export default Navplace