import React from 'react';
import { useNavigate } from 'react-router';

const Error = () => {
    const navigate =useNavigate();
    return (
        <div className='flex justify-center items-center flex-col gap-5 h-screen text-center'>
            <h1 className=' bg-gradient-to-r from-blue-600 via-green-500 to-indigo-400 inline-block text-transparent bg-clip-text text-9xl font-bold'>404</h1>
            <h2 className='text-4xl uppercase font-semibold'>Opps! page not found</h2>
            <p className='text-xl'>Sorry, the page you're looking for doesn't exist.</p>
            <button className='btn rounded-full bg-linear-to-r from-blue-600 to-blue-400 text-white hover:scale-105' onClick={()=>navigate('/')}>Return Home</button>
        </div>
    );
};

export default Error;