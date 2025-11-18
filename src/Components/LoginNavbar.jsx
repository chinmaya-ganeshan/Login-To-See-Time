import React from "react";
import { BrowserRouter as Router, Routes,Link, Route} from 'react-router-dom' 
import "./LoginNavbar.css"
import Time from "./Time";
import { useNavigate } from "react-router-dom";


const LoginNavbar = () => {
    const navigate = useNavigate()
    const clicksss = () => {
        const ele1 = document.getElementById("inp1").value
        const ele2 = document.getElementById("inp2").value
        if(ele1 && ele2 ){
        // window.location.href =Time
        navigate('/time');
        }
        else{
            alert("Enter the values")
        }
    }

    return(
        <div id="div1">
            
<div id="div2">
    <label htmlFor="inp1" id="lab1">User-Id<input type="text" id="inp1" name="inp1" required placeholder="Enter User Id..."/></label>
    <br />
    <br />
    <br />
    <label htmlFor="inp2" id="lab2">Password<input type="password" id="inp2" name="inp2" required placeholder="Enter Password..."/></label>
    <br />
    <br />
    <br />
    <button onClick={clicksss}>Submit</button>
</div>

        </div>
    )

    
}

export default LoginNavbar;

//<Link to="/time">Submit</Link>