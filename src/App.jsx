import { Routes, Route } from 'react-router-dom';
import Fav from './pages/Fav.jsx';
import Home from './pages/Home.jsx';
import Navbar from "./componets/Navbar.jsx";
import "./css/App.css"



function App() {

  return (
    <div>
      <Navbar />
    <main>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/fav" element={ <Fav />} />
      </Routes>
    </main>
    </div>
      
    );
}

export default App;
