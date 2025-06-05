import { createContext, useContext, useState, useEffect } from 'react';
//import api from '../api/index.js';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState("");
  const [message, setMessage] = useState("");

  // Login: Save token + update user
  const login = async (email, password) => {
    const opts = {
        method: "Post",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            "email": email,
            "password": password
        })
      }
    try {
      const res = await fetch('http://localhost:5000/auth/login', opts);
      if(Response.status){
        alert("There has been some error");
        return false;
      }
      const data = await res.json()
      console.log("This came from the backend", data);
      sessionStorage.setItem('token', data.access_token);
      setToken(data.access_token); // Assume backend returns user data
      return true;
    } catch (err) {
      console.error("There has been an error login in:", err);
      
    }
  };

  // Logout: Clear token + reset user
  const logout = () => {
    sessionStorage.removeItem('token');
    console.log("Login out");
    
    setToken(null);
  };

  // Refresh: 
  const refresh = () => {
    const token = sessionStorage.getItem('token');
     console.log("Application just loaded, synching the session Storage token");
    if (token && token!="" && token!="undefined") setToken(token)
  };

  const getMessage = () => {
    
    const opts = {
        headers: {
            Authorization: "Bearer " + token
        }
      }

      fetch('http://localhost:5000/api/',opts)
      .then(res => res.json())
      .then(data => setMessage(data.message))
      .catch(error => console.log("Error loading message from backend", error));
  };

  return (
    <AuthContext.Provider value={{ token, login, logout,refresh, message, getMessage }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);