import React from "react";
import Home from "./pages/Home";
import { Route, Routes } from "react-router-dom";
import About from "./pages/About";
import Register from "./pages/auth/Register";
import Login from "./pages/auth/Login";
import Navbar from "./components/Navbar";
import PrivateRoute from "./components/PrivateRoute";
import HotelDetail from "./pages/auth/HotelDetail";

function App() {
  return (
    <div>
    

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        {/* protected routes */}
        
        <Route
          path="/hoteldetail/:id"
          element={<HotelDetail/>
            // <PrivateRoute>
              
            //   <HotelDetail />
            // </PrivateRoute>
          }
        />
      </Routes>
    </div>
  );
}

export default App;
