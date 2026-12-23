import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { setAuthError } from '../../redux-state/slice/authErrorPopUpSlice';

const AuthErrorPopUp = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const handleLogin = () => {
        dispatch(setAuthError(false));
        navigate('/login');
    };

    return (
        /* Bottom Layer: Full-screen Flexbox backdrop */
        <div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
        >
            {/* Top Layer: Centered Popup Card */}
            <div className="flex flex-col items-center gap-4 w-full max-w-md rounded-xl bg-white p-6 text-center shadow-2xl">
                <h2 className="text-lg font-semibold text-gray-900">
                    Your session has expired. Please log in again.
                </h2>
                <button
                    type="button"
                    onClick={handleLogin}
                    className="w-full rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700 transition"
                >
                    Login
                </button>
            </div>
        </div>
    );
};

export default AuthErrorPopUp;