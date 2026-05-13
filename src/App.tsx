import React from 'react';
import logo from './logo.svg';
import { Navigate, Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import Login from './Pages/Login/login.tsx';
import NavBar from './components/NavBar/NavBar.tsx';
import NewUser from './Pages/NewUser/NewUser.tsx';
import Mapa from './Pages/Mapa/Mapa.tsx';
import Home from './Pages/Home/Home.tsx';
import Footer from './components/Footer/Footer.tsx';
import Profile from './Pages/UserPage/Profile.tsx';
import FavoritesPage from './Pages/FavoritesPage/FavoritesPage.tsx';

function App() {
  return (
    <Router>
      <Routes>
        {/* Rotas sem NavBar/Footer */}
        <Route path='/NewUser' element={<NewUser />} />
        <Route path='/' element={<Login />} />

        {/* Rotas com NavBar/Footer */}
        <Route
          path="/*"
          element={
            <>
              <NavBar />
              <main style={{ minHeight: 'calc(100vh - 80px)' }}>
                <Routes>
                  <Route path="Home" element={<Home />} />
                  <Route path="mapa" element={<Mapa />} />
                  <Route path="favorites" element={<FavoritesPage />} />
                  <Route path="perfil" element={<Profile />} />
                  {/* Redireciona qualquer rota desconhecida dentro de /* para Home */}
                  <Route path="*" element={<Navigate to="/Home" />} />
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
