import React from 'react';
import { Navigate, Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import Login from './Pages/Login/login';
import Home from './Pages/Home/Home';
import NavBar from './components/NavBar/NavBar';
import NewUser from './Pages/NewUser/NewUser';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/NewUser" element={<NewUser />} />
        <Route path="" element={<Login />} />
        <Route
          path="*"
          element={
            <>
              <NavBar />
              <main style={{ minHeight: 'calc(100vh - 80px)' }}>
                <Routes>
                  <Route path="/inicio" element={<Home />} />
                  <Route path="/Home" element={<Navigate to="/inicio" />} />
                  <Route path="/" element={<Navigate to="/inicio" />} />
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
