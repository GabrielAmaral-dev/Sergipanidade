import React from 'react';
import logo from './logo.svg';
import { Navigate, Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import Login from './Pages/Login/login.tsx';
import NavBar from './components/NavBar/NavBar.tsx';
import NewUser from './Pages/NewUser/NewUser.tsx';
import Mapa from './Pages/Mapa/Mapa.tsx';
import Home from './Pages/Home/Home.tsx';
import Footer from './components/Footer/Footer.tsx';
import Profile from './Pages/UserPage/Profile';

function App() {
  return (
    <Router>
      <Routes>
        <Route path='/NewUser' element={<NewUser />} />
        <Route path='' element={<Login />} />
        <Route
          path="*"
          element={
            <>
              <NavBar />
                <main style={{ minHeight: 'calc(100vh - 80px)' }}>
                  <Routes>
                    <Route path="/Home" element={<Home />} />
                    
                    <Route path="/" element={<Navigate to="/Home" />} />
                    <Route path='/mapa' element={<Mapa />} />
                    
                    <Route path="/perfil" element={<Profile />} />
                  </Routes>
                </main>
              <Footer />
            </>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
