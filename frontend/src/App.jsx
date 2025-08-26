import { Routes, Route } from "react-router-dom";
import { AppProvider } from './context/AppContext';

import Home from "./pages/Home"
import Login from "./pages/Login"
import Navbar from "./components/Navbar";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";

function App() {

  return (
    <>
    <AppProvider>
    <Navbar/>
      <Routes>
      <Route path="/" element={<Home/>} />
      <Route path="/login" element={<Login/>} />
      <Route path="/signin" element={<SignIn/>} />
      <Route path="/signup" element={<SignUp/>} />
        </Routes>
    </AppProvider>    
    </>
  )
}

export default App
