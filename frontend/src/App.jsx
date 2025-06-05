import { Routes, Route } from "react-router-dom";
import { AppProvider } from './context/AppContext';

import Home from "./pages/Home"
import Login from "./pages/Login"
import Navbar from "./components/Navbar";
import SignIn from "./pages/SignIn";

function App() {

  return (
    <>
    <AppProvider>
    <Navbar/>
      <Routes>
      <Route path="/" element={<Home/>} />
      <Route path="/login" element={<Login/>} />
      <Route path="/signin" element={<SignIn/>} />
        </Routes>
    </AppProvider>    
    </>
  )
}

export default App
