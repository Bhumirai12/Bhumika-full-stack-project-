import './App.css';
import React from "react";
import { Routes, Route, BrowserRouter } from "react-router-dom";

import Home from './pages/Home';
import Login from './component/Login';
import Signup from './component/Signup';

function App() {
  return (
    <BrowserRouter>
    <>
      <Routes>
        <Route path="/" element={<Home/>} />
         <Route path="/login" element={<Login />} />  
        <Route path="/signup" element={<Signup />} />   
      </Routes>
    </>
    </BrowserRouter>
  );
}

export default App;
