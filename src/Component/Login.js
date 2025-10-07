import { useState } from "react";
function Login(){
    const[username,setUsername]=useState("megha");
    const onSubmitHandler = (event)=>{
        event.prevent.Default();
        console.log(username);
    }

    const OnchangeHandler = (event)=>{
        setUsername(event.target.value)
        console.log(username);
    }

    return(<>
        <form onSubmit={onSubmitHandler}>
            <input type ="text" 
            name="usename"
            onChange={OnchangeHandler}
            value={username}
            
            />
            <button>submit</button>
        </form>
        </> )
}
export default Login;