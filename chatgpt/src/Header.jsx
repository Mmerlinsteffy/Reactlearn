import Navplace from "./Navplace";
function Header() {
  return (
    <header style={{
      background: "red",
      height: "100px",
      position:"fixed",
      top:"0",
      left:"0",
      right:"0"
    }}>
      <Navplace/>
    </header>
  );
}
export default Header;
