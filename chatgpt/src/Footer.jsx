function Footer() {
    const Footstyle={
      backgroundColor: "pink",
      height: "50px",
      textAlign:"center",
      color:"black",
      fontWeight:"bolder",
      position:"fixed",
      left:"0",
      right:"0",
      bottom:"0",
      fontSize:"20px"
    }
  return (
    <footer style={Footstyle}>
      &copy; Lorem Ipsum
    </footer>
  );
}

export default Footer;
