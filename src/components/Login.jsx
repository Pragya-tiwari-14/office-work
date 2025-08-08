import React, { useState } from 'react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const submitHandler = (e) => {
    e.preventDefault();
    console.log("Email is:", email);
    console.log("Password is:", password);

    setEmail('');
    setPassword('');
  };

  return (
    <div className='flex h-screen w-screen items-center justify-center'>
      <div className='border-2 border-red-600 p-6'>
        <form
          onSubmit={submitHandler}
          className='flex flex-col items-center justify-center gap-4'
        >
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder='Enter your email'
            className='text-black outline-none border-2 border-emerald-600 text-xl py-3 px-5 rounded-full placeholder:text-black'
          />

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            placeholder='Enter password'
            className='text-black outline-none border-2 border-emerald-600 text-xl py-3 px-5 rounded-full placeholder:text-black'
          />

          <button
            type='submit'
            className='bg-emerald-600 text-white px-6 py-2 rounded-full text-lg hover:bg-emerald-700 transition'
          >
            Log In
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
