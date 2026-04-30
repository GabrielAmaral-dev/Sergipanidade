import React from 'react';
import logo from './logo.svg';
import { Navigate, Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import Login from './Pages/Login/login';
import { Home } from '@mui/icons-material';
import NavBar from './components/NavBar/NavBar';

function App() {
  return (
    <Router>
      <Routes>
        <Route path='' element={<Login />} />
        <Route
          path="*"
          element={
            <>
              <NavBar />
              <main style={{ minHeight: 'calc(100vh - 80px)' }}>
                <Routes>
                  <Route path="/Home" element={<Home />} />
                  
                  {/* Redirecionamento padrão dentro da área logada */}
                  <Route path="/" element={<Navigate to="/Home" />} />
                </Routes>
              </main>
            </>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
