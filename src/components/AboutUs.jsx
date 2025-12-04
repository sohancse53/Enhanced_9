import React from 'react';
import { FaGamepad, FaRocket, FaUsers } from 'react-icons/fa';
import { GiAchievement } from 'react-icons/gi';

const AboutUs = () => {
    return (
      <section className="  py-16 px-4 md:px-20">

      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">About     <p  className="font-bold  text-blue-600 "><span className='text-red-700'>Gami</span>FY</p></h2>
        <p className=" max-w-2xl mx-auto text-lg md:text-xl">
          Gamify is your ultimate destination for discovering, exploring, and enjoying the best games across all genres. 
          Whether you're a casual gamer or a pro, we bring you a curated collection of top-rated games with ratings, reviews, 
          and all the info you need to level up your gaming experience.
        </p>
      </div>


      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
        <div className="p-6  rounded-xl  transition duration-300 shadow-md">
          <FaGamepad className="mx-auto text-5xl mb-4 text-indigo-500" />
          <h3 className="text-2xl font-semibold mb-2">Vast Collection</h3>
          <p className="">Discover hundreds of games from FPS, RPG, Strategy, and more in one place.</p>
        </div>

        <div className="p-6  rounded-xl  transition duration-300 shadow-md">
          <FaRocket className="mx-auto text-5xl mb-4 text-green-500" />
          <h3 className="text-2xl font-semibold mb-2">Latest Releases</h3>
          <p className="">Stay updated with the newest games and trending titles in the gaming world.</p>
        </div>

        <div className="p-6  rounded-xl  transition duration-300 shadow-md">
          <GiAchievement className="mx-auto text-5xl mb-4 text-yellow-500" />
          <h3 className="text-2xl font-semibold mb-2">Top Ratings</h3>
          <p className="">See the highest-rated games and find the best experiences recommended by players.</p>
        </div>

        <div className="p-6  rounded-xl  transition duration-300 shadow-md">
          <FaUsers className="mx-auto text-5xl mb-4 text-pink-500" />
          <h3 className="text-2xl font-semibold mb-2">Community Driven</h3>
          <p className="">Join a community of gamers, share experiences, and explore games together.</p>
        </div>
      </div>
    </section>
    );
};

export default AboutUs;