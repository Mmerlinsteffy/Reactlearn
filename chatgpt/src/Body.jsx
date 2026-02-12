import Show from "./Show";
import Buddy from "./Buddy";
import Todo from "./Todo";
import Filteringsearch from "./Filteringsearch";
function Body() {
    const parent={
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "20px",
        alignItems: "center" 
    }
  return (
    <>
     // <main style={{
      background: "aqua",
      padding: "90px"
    }}>
      <div style={parent}>
        <img
          src="/src/assets/airplane.jpg"
          style={{ width: "100%", height: "450px", objectFit: "cover" }}/>
        <p style={{ textAlign: "justify", color:"black"}}>
          Lorem ipsum dolor sit amet consectetur adipisicing elit.
          Voluptatibus excepturi enim eum exercitationem illum beatae. Lorem, ipsum dolor sit amet consectetur adipisicing elit. Reiciendis provident commodi voluptatibus pariatur necessitatibus, fugit dolore veniam repudiandae quam natus amet iusto. Vitae corrupti architecto fugiat ex impedit deleniti. Magni sunt sint, et earum velit incidunt consequuntur aperiam harum architecto laboriosam? Iure beatae quas nesciunt quae eum! Recusandae facilis reprehenderit incidunt corrupti cumque blanditiis voluptatem est reiciendis nulla. Quis placeat saepe beatae inventore impedit ipsa iste ex culpa error voluptatem dolor ut odio, tempore nostrum? Explicabo maiores nostrum libero suscipit possimus vel consequatur corporis repellendus neque veritatis, provident aliquam omnis architecto voluptatum iste harum amet officiis, voluptatem quam quos sequi vitae fugiat. Ad facere deserunt velit impedit, cumque sed enim nesciunt optio eum tenetur odio laudantium voluptatibus fugit sequi accusantium asperiores quae, voluptatum saepe sit dolor nihil, fugiat quidem quibusdam ex. Tempora excepturi quam deserunt eos itaque perferendis magni assumenda ea, officiis, neque ipsa, in libero nihil animi quas. Similique harum ut voluptas veritatis quod? Voluptate molestiae in quas obcaecati reiciendis dignissimos rem consequuntur, amet quo, blanditiis, minus ut! Unde ipsum cupiditate ipsa corporis iure deleniti ullam, accusantium quas vero quia, sequi itaque quasi sapiente voluptatum aliquid eos nobis provident? Sit minima aut debitis quaerat molestias quasi ad non nam.
        </p>
      </div>
        <Show/>
    <Buddy/>
    <Todo/>
    <Filteringsearch/>
    </main>
    </>
   
    
  );
}





export default Body;
