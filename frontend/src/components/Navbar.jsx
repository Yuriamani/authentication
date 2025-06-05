import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const { token, logout } = useAuth();

  return (
    <nav className='flex justify-between bg-gray-300 w-full h-10'>
    <span className='bg-amber-400 rounded-b-md'>
    <Link to="/">
    <p className='text-center font-mono'> React Boilerplate</p>
    </Link>
    </span>
    <div className='rounded-md bg-blue-300'>
      {!token ? (
    <button >
        <Link to="/login">
        <p className='text-blue-950 font-mono font-extrabold' >Login</p>
        </Link>
        </button>
        ) : (
          <button onClick={logout}>Log Out.</button>
        )}
      </div>
    </nav>
  );
};

export default Navbar

