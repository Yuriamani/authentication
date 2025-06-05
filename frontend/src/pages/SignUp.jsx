import { useState } from 'react'

function SignUp() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleClick = () => {
    const opts = {
        method: 'POST',
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            "email": email,
            "password": password
        })
    }
    fetch('http://127.0.0.1:5000/auth/signup', opts)
    .then( resp => {
        if(resp.status === 200) return resp.json();
        else alert("There has been some error")
    })
    .then()
    .catch(error => {
        console.error("There was an error", error);
        
    })
  }

  return (
    <>
      <h1>SignUp</h1>
      <input type='text' placeholder='email' value={email} onChange={(e) => {setEmail(e.target.value)}}/>
      <input type='password' placeholder='password' value={password} onChange={(e) => {setPassword(e.target.value)}}/>
      <button onClick={handleClick}>Send</button>
    </>
  )
}

export default SignUp
