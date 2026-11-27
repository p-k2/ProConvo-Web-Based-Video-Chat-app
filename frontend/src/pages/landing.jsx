import React from 'react' ;
import "../App.css";
import { Link, useNavigate } from 'react-router-dom';
import VideoCallIcon from "@mui/icons-material/VideoCall";

export default function LandingPage(){


    const router = useNavigate() ;
    return (
        <div className='landingpageContainer'>
            <nav>

                <div className='NavHeader'>
                  {/* <VideoCallIcon className="brand-icon" />  */}
                   <h2>ProConvo</h2>
                </div>
                <div className='navList'> 
                    <p onClick = {()=>{
                        router("/preface");
                    }}>Join as Guest</p>
                    <p
                    onClick = {()=>{
                        router("/auth");
                    }}>Register</p>
                    <div role="button"> <p
                    onClick = {()=>{
                        router("/auth");
                    }}>Login</p></div>
                </div>
            </nav>

            <div className="landingMainContainer">

                <div>
                    <h1><span style={{color: "#d97500"}}>Connect</span> with your loved ones</h1>
                    <p>Cover a distance by ProConvo</p>
                    <div className= "getStarted" role= "button">
                        <Link to="/auth">Get Started</Link>
                    </div>
                </div>
                <div>
                    <img src="/mobile.png"></img>
                </div>
            </div>
        </div>
    )
}
