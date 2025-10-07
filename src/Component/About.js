import { useState } from "react";

function About() {

    const [formData, setformData] = useState({
        fname: "",
        lname: "",
        email: "",
        password: "",
        address:"",
        city:"",
        sub:false

    })
    const [error, setError] = useState({});
    const onSubmitHandler = (event) => {
        event.preventDefault();
        setError({});
        if (formData.fname === '' || formData.fname === null) {
            // alert("can't br Blank");
            setError({
                fname: 'Cant be Blank'
            })
        }
        else if (formData.password.length < 3 || formData.password.length > 9) {
            //alert("should be in range");
            setError({
                pass: 'Should be in range'
            })
        }
        else {
            console.log(formData);
        }
        return;
    }



    const onChangeHandler = (event) => {
        setformData({
            ...formData,
            [event.target.name]: event.target.type ==='checkbox'? event.target.checked : event.target.value
        })
    }
        return (<>
            <form onSubmit={onSubmitHandler}>
                <input name="fname"
                    onChange={onChangeHandler}
                    value={formData.fname}
                /><br /><br />
                <p style={{color:'red'}}>{error.fname}</p>

                <input name="lname"
                    onChange={onChangeHandler}
                    value={formData.lname} /><br /><br />

                <input name="email"
                    onChange={onChangeHandler}
                    value={formData.email} /><br /><br />

                <input name="password"
                    onChange={onChangeHandler}
                    value={formData.password} /><br /><br />
                    <p style= {{color:'red'}}>{error.pass}</p>

                <textarea name="address"
                    onChange={onChangeHandler}
                    value={formData.address}
                /><br /><br />


                <select name="city"
                    onChange={onChangeHandler}
                    value={formData.city}
                >

                <option value ="Pune">Pune</option>
                 <option value ="Mumbai">Mumbai</option>
                  <option value="Delhi">Delhi</option>

                  </select>
                  <br/><br/>

                  <input type="checkbox"
                  name ="sub"
                  onChange={onChangeHandler}
                  checked={formData.sub}
                  /><br /><br />



               
                <button>Submit</button>
            </form>
            <p>{JSON.stringify(formData)}</p>

        </>)
    }
    export default About;