import { BrowserRouter as Router,Routes,Route } from "react-router-dom";
import Home from './includes/Home.jsx';
import About from './includes/About.jsx';
import Contact  from './includes/Contact.jsx';
import NavBar from './includes/NavBar.jsx';
import Login from './includes/Login.jsx';
import Registration from './includes/Registration.jsx';
import  './App.css';
const App=()=>{
  return(
    <div className="App">
      <Router>
        <NavBar />
        <Routes>
        <Route path="/" element={<Home />} />
        
        <Route path="/Login" element={<Login />} />
        <Route path="/About" element={<About />} />
        <Route path="/Contact" element={<Contact />} />
        <Route path="/NavBar" element={<NavBar />} />
        
        <Route path="/Registration" element={<Registration />} />
        </Routes>
      </Router>
    </div>
  )
}

export default App;