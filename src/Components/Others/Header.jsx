import React from 'react'
import {useDispatch} from 'react-redux';
import { setAccessToken } from '../../redux-state/slice/accessTokenSlice';
import {useNavigate} from 'react-router-dom';

const Header = ({ username }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const handleLogout = () => {
    dispatch(setAccessToken(null));
    navigate('/login');
  }

  
  return (
    <div className='flex justify-between items-start w-full'>
      <div>
        <p className='text-xs uppercase tracking-wider text-zinc-500'>
          Welcome back
        </p>
        <h1 className='text-2xl font-semibold text-zinc-50 mt-0.5'>
          {username || 'Dashboard'}
        </h1>
      </div>

      <button className='text-sm text-zinc-400 hover:text-red-400 transition-colors duration-200 cursor-pointer mt-1' onClick={handleLogout}>
        Logout
      </button>
    </div>
  )
}

export default Header
