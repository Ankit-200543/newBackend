import React, { useState } from 'react'
import { login } from '../../../services/auth.service';
import { useDispatch } from 'react-redux';
import { setAccessToken } from '../../../redux-state/slice/accessTokenSlice';
import { useNavigate } from 'react-router-dom'

const Login = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const submitHandler = async (e) => {
        e.preventDefault();
        const userData = { email, password }
        try {
            const response = await login(userData);
            if (response.accessToken) {
                dispatch(setAccessToken(response.accessToken))
            }
            navigate('/employee')
        } catch (err) {
            console.log('something went wrong')
        }
    }

    return (
        <div className='flex h-screen w-screen items-center justify-center bg-zinc-950'>
            <div className='w-full max-w-sm mx-4'>
                {/* Card */}
                <div className='bg-zinc-900 border border-zinc-700 rounded-2xl p-8 flex flex-col gap-6'>

                    {/* Title */}
                    <div className='text-center'>
                        <h1 className='font-heading text-2xl font-bold text-zinc-50'>
                            Welcome back
                        </h1>
                        <p className='text-sm text-zinc-400 mt-1'>
                            Sign in to your account
                        </p>
                    </div>

                    {/* Form */}
                    <form onSubmit={submitHandler} className='flex flex-col gap-4'>
                        <div className='flex flex-col gap-1.5'>
                            <label className='text-xs font-medium text-zinc-400 uppercase tracking-wide'>
                                Email
                            </label>
                            <input
                                required
                                type="email"
                                placeholder='you@company.com'
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className='
                                    w-full text-sm text-zinc-50
                                    bg-zinc-800 border border-zinc-700
                                    rounded-lg outline-none
                                    px-3 py-2.5
                                    placeholder:text-zinc-500
                                    focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500
                                    transition-colors duration-200
                                '
                            />
                        </div>

                        <div className='flex flex-col gap-1.5'>
                            <label className='text-xs font-medium text-zinc-400 uppercase tracking-wide'>
                                Password
                            </label>
                            <input
                                required
                                type="password"
                                placeholder='••••••••'
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className='
                                    w-full text-sm text-zinc-50
                                    bg-zinc-800 border border-zinc-700
                                    rounded-lg outline-none
                                    px-3 py-2.5
                                    placeholder:text-zinc-500
                                    focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500
                                    transition-colors duration-200
                                '
                            />
                        </div>

                        <button
                            type='submit'
                            className='
                                w-full mt-1
                                bg-emerald-600 hover:bg-emerald-500
                                text-white text-sm font-medium font-sans
                                py-2.5 rounded-lg
                                transition-colors duration-200
                                cursor-pointer
                            '
                        >
                            Sign in
                        </button>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default Login
