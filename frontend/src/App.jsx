import {Route, BrowserRouter as Router, Routes} from "react-router-dom";
import LandingPage from "./pages/landing.jsx" ;
import Authentication from "./pages/authentication.jsx";
import { AuthProvider } from "./contexts/AuthContext.jsx";
import VideoMeetComponent from "./pages/videomeet.jsx";
import HomeComponent from "./pages/home.jsx";
import History from "./pages/history.jsx";
import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';
import { CssBaseline, Typography } from '@mui/material';

function App() {


  return (
    <>
    <CssBaseline >

    </CssBaseline>
     <Typography variant="h4"></Typography>
    <Router>
      <AuthProvider>
      <Routes>
        <Route path = "/" element = {<LandingPage/>} />
        <Route path = "/home" element = { <HomeComponent/>} />
        <Route path = "/auth" element = {<Authentication/>} />
        <Route path = "/:url" element = {<VideoMeetComponent/>} />
        <Route path = "/history" element = { <History/>} />

      </Routes>
      </AuthProvider>
    </Router>
    </>
  )
}

export default App
