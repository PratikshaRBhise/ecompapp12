import { useContext } from "react";
import { NavLink, Outlet } from "react-router-dom";
import { ThemeContext } from "../Context/ThemeContext";
import light from '../icons/light_mode_24dp_1F1F1F_FILL0_wght400_GRAD0_opsz24.svg';
import Dark from '../icons/contrast_24dp_1F1F1F_FILL0_wght400_GRAD0_opsz24.svg';


function Nav(){

  const {theme,setTheme} = useContext(ThemeContext);
  console.log(theme);

  let mystyle = {};
  if(theme === 'light'){
    mystyle = {
      background:'#DB7093'
    }
  }
  else if(theme === 'dark'){
    mystyle = {
      background:'#9966cc'
    }
  }

    return(<>
    <header>
        <nav className="navbar navbar-expand-sm 
        navbar-light"
        style={mystyle}
        // onClick={()=>setTheme('dark')}
        >
  <div className="container-fluid">
    <ul className="navbar-nav">
      
      <li className="nav-item">
        <NavLink className="nav-link active" to={"/home"}>Home</NavLink>
      </li>

     <li className="nav-item">
        <NavLink className="nav-link" to={"/about"}>About</NavLink>
      </li>

      <li className="nav-item">
        <NavLink className="nav-link" to={"/contact"}>Contact</NavLink>
      </li>

      <li className="nav-item">
        <NavLink className="nav-link " to={"/rej"}>Register</NavLink>
      </li>

      <li className="nav-item">
        <NavLink className="nav-link " to={"/login"}>Login</NavLink>
      </li>
      {
        theme === 'light'
        ?(
        <img src={light}
        onClick={()=>setTheme('dark')}
        alt="light"
        />

        ):
        (
        <img src={Dark}
        onClick={()=>setTheme('light')}
        alt="dark"
        />

        )

      }


    </ul>
  </div>
</nav>
    </header>
    <main>
        <Outlet />
    </main>
        
        </> )
}
export default Nav;