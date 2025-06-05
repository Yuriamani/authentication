import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom'; // For redirects


function Login() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const { token, login } = useAuth();
  console.log("this is your token", token);
  const navigate = useNavigate();

  const handleClick = () => {
    login(email,password)
    
  }

  //if (token && token !== "" && token !== "undefined") navigate('/');

  useEffect(() => {
    if (token && token !== "" && token !== "undefined") {
      navigate('/');
    }
  }, [token, navigate]);

  return (
    <>
      <h1>Login</h1>
      {token && token!="" && token!="undefined" ? ("You are logged in with this token" + token) :  (
      <div>
      <input type='text' placeholder='email' value={email} onChange={(e) => {setEmail(e.target.value)}}/>
      <input type='password' placeholder='password' value={password} onChange={(e) => {setPassword(e.target.value)}}/>
      <button onClick={handleClick}>Send</button>
      </div>
     )};
    </>
  )
}

export default Login
