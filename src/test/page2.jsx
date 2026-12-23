import React from 'react'
import {useDispatch} from 'react-redux';
import { setAccessToken } from '../redux-state/slice/accessTokenSlice';
import { getme } from '../services/auth.service';

const page2 = () => {
  const dispatch = useDispatch();

  return (
    <div>
      <button onClick={() => dispatch(setAccessToken('new-access-token'))}>
        Set Access Token
      </button>

      <button onClick={async () => {
        try {
          const response = await getme();
          console.log('User data:', response);
        }
        catch (err) {
          console.log('Error fetching user data:', err);
        }
      }}>
        Get User Data
      </button>

      <button onClick={() => dispatch(setAccessToken(''))}>
        Clear Access Token
      </button>
    </div>
  )
}

export default page2
