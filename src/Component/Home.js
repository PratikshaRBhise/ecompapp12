import App1 from "../App1";
import { ThemeContext } from "../Context/ThemeContext";
import { useContext } from "react";

function Home(){
     const {theme} = useContext(ThemeContext);
      console.log(theme);
    return(<>
        <p>This is Home page </p>
        <App1 />
        </> 
        )
}
export default Home;