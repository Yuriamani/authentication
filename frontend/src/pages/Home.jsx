import { useEffect } from 'react'
import { useAuth } from '../context/AuthContext';

function Home() {
  const { token, message, getMessage } = useAuth();

  useEffect(() => {
    if (token && token !== "" && token !== "undefined") getMessage()
  }, [token]);

  return (
    <>
      <h1 className='text-center font-mono text-xl'>Home</h1>
      <p className='font-bold text-center'>My name is Yuri</p>
      <div className='text-center'>{message}</div>
    </>
  )
}

export default Home
