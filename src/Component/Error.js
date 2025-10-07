import { useRouteError } from "react-router-dom";

function Error(){
    const err = useRouteError();
    console.log(err);
    return(
        <>
        <h1>{err.status}</h1>
        <h2>{err.statusText}</h2>
        <p>{err.data}</p>
        <img src="https://www.textures4photoshop.com/tex/thumbs/screen-error-glich-texture-background-thumb37.jpg"/>
    </>
    )

}
export default Error;