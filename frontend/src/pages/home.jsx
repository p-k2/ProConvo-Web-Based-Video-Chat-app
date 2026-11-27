// import React, { useState , useContext} from "react";
// import withAuth from "../utils/withAuth";
// import { useNavigate } from "react-router-dom";
// import "../App.css" ;
// import { AuthContext } from "../contexts/AuthContext";
// import IconButton from '@mui/material/IconButton';
// import RestoreIcon from '@mui/icons-material/Restore';
// import Button from "@mui/material/Button";
// import TextField from '@mui/material/TextField';

//  function HomeComponent(){


//    let navigate = useNavigate() ;

//    const [meetingCode , setMeetingCode] = useState("")

//    const { addToUserHistory} = useContext( AuthContext);
//    let handleJoinVideoCall = async() =>{
//       await addToUserHistory(meetingCode)
//       navigate(`/${meetingCode}`)
//    }

//     return (
//        <>
//        <div className="navBar">
//          <div style = {{ display: "flex"  , alignItems: "center"}}>
//             <h3> ProConvo</h3>

//          </div>

//          <div style = {{ display: "flex"  , alignItems: "center"}}>
//             <IconButton onClick = { 
//                ()=>{navigate("/history")}}
//                > 

//                <RestoreIcon>
                 
//                </RestoreIcon>
//                 <p>History</p>
//             </IconButton>
//             <Button onClick = { ()=>{
//                localStorage.removeItem("token"),
//                navigate("/auth")
//             }}>
//                Logout
//             </Button>

//          </div>
         
         
//           </div>

//           <div  className="meetContainer"> 
//                <div className= "leftPanel">
//                   <div>
//                      <h2>
//                         Providing Quality Video Call Just Like Quality 
//                      </h2>
//                      <div style = {{ display: "flex" , gap: "10px"}}>
//                         <TextField onChange = { e=> setMeetingCode(e.target.value)} id= "outlined-basic" label = "Meeting Code" variant = "outlined"></TextField>
//                         <Button  onClick = {handleJoinVideoCall} variant= "contained">Join</Button>

//                        </div>
//                   </div>

//                </div>
//                <div className = "rightPanel" >
//                   <img srcSet = "/logo.png" alt="" />

//                </div>
//           </div>

//        </> 
//     )

// }


// export default withAuth( HomeComponent)
import React, { useState, useContext } from "react";
import withAuth from "../utils/withAuth";
import { useNavigate } from "react-router-dom";

import { AuthContext } from "../contexts/AuthContext";

import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";

import VideoCallIcon from "@mui/icons-material/VideoCall";
import HistoryIcon from "@mui/icons-material/History";
import LogoutIcon from "@mui/icons-material/Logout";
import VideocamIcon from "@mui/icons-material/Videocam";
import ScreenShareIcon from "@mui/icons-material/ScreenShare";
import ChatIcon from "@mui/icons-material/Chat";

import "./Home.css";


function HomeComponent() {

    const navigate = useNavigate();

    const [meetingCode, setMeetingCode] = useState("");

    const { addToUserHistory } = useContext(AuthContext);


    const handleJoinVideoCall = async () => {

        const code = meetingCode.trim();

        if (!code) {
            alert("Please enter a meeting code");
            return;
        }

        await addToUserHistory(code);

        navigate(`/${code}`);
    };


    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/auth");
    };


    return (

        <div className="home-container">

            {/* NAVBAR */}

            <nav className="home-navbar">

                <div className="brand">
                    <VideoCallIcon className="brand-icon" />

                    <h2>Pro<span>Convo</span></h2>
                </div>


                <div className="navbar-actions">

                    <Button
                        startIcon={<HistoryIcon />}
                        onClick={() => navigate("/history")}
                        className="history-btn"
                    >
                        History
                    </Button>


                    <Button
                        variant="outlined"
                        color="error"
                        startIcon={<LogoutIcon />}
                        onClick={handleLogout}
                        className="logout-btn"
                    >
                        Logout
                    </Button>

                </div>

            </nav>


            {/* HERO SECTION */}

            <main className="home-main">

                <section className="hero-section">

                    <div className="hero-badge">
                        <VideoCallIcon />
                        <span>Simple. Secure. Seamless.</span>
                    </div>


                    <h1>
                        Connect. <span>Collaborate.</span>
                        <br />
                        Communicate.
                    </h1>


                    <p className="hero-description">
                        Experience seamless video meetings with high-quality
                        audio, video and real-time communication.
                        Stay connected wherever you are.
                    </p>


                    {/* MEETING CARD */}

                    <div className="meeting-card">

                        <div className="meeting-card-heading">

                            <div className="meeting-card-icon">
                                <VideoCallIcon />
                            </div>

                            <div>
                                <h3>Join a Meeting</h3>
                                <p>
                                    Enter your meeting code to get started.
                                </p>
                            </div>

                        </div>


                        <div className="meeting-input-area">

                            <TextField
                                fullWidth
                                label="Meeting Code"
                                variant="outlined"
                                value={meetingCode}
                                onChange={(e) =>
                                    setMeetingCode(e.target.value)
                                }
                                onKeyDown={(e) => {
                                    if (e.key === "Enter") {
                                        handleJoinVideoCall();
                                    }
                                }}
                            />


                            <Button
                                variant="contained"
                                onClick={handleJoinVideoCall}
                                className="join-btn"
                            >
                                JOIN
                            </Button>

                        </div>


                        <p className="meeting-note">
                            Don't have a meeting code? Ask the host to
                            share one with you.
                        </p>

                    </div>

                </section>


                {/* FEATURES SECTION */}

                <section className="features-section">

                    <div className="features-heading">
                        <h2>Everything you need to connect</h2>

                        <p>
                            Powerful features for a better meeting experience.
                        </p>
                    </div>


                    <div className="features-grid">


                        <div className="feature-card">

                            <div className="feature-icon video-feature">
                                <VideocamIcon />
                            </div>

                            <h3>Video & Audio Calls</h3>

                            <p>
                                Enjoy smooth one-to-one video communication
                                with audio and camera controls.
                            </p>

                        </div>


                        <div className="feature-card">

                            <div className="feature-icon screen-feature">
                                <ScreenShareIcon />
                            </div>

                            <h3>Screen Sharing</h3>

                            <p>
                                Share your screen and make collaboration
                                easier during meetings.
                            </p>

                        </div>


                        <div className="feature-card">

                            <div className="feature-icon chat-feature">
                                <ChatIcon />
                            </div>

                            <h3>Real-time Chat</h3>

                            <p>
                                Communicate through instant messages
                                while participating in a video call.
                            </p>

                        </div>


                    </div>

                </section>

            </main>


            {/* FOOTER */}

            <footer className="home-footer">
                <p>© 2026 ProConvo. Connect without boundaries.</p>
            </footer>

        </div>

    );

}


export default withAuth(HomeComponent);