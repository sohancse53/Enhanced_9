import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useLoaderData } from 'react-router';
import GameCard from '../components/GameCard';
import { motion, spring } from "motion/react";

const GameGallery = () => {
  const games = useLoaderData();


  const [sortOrder, setSortOrder] = useState("asc"); 
  const [selectedCategory, setSelectedCategory] = useState("All");


  const categories = ["All", ...new Set(games.map(game => game.category))];


  const filteredGames = selectedCategory === "All" 
    ? games 
    : games.filter(game => game.category === selectedCategory);


  const sortedGames = filteredGames.sort((a, b) => {
    if(sortOrder === "asc") return parseFloat(a.ratings) - parseFloat(b.ratings);
    else return parseFloat(b.ratings) - parseFloat(a.ratings);
  });

  return (
    <div>
   

      <motion.main
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: spring }}
        className='w-11/12 mx-auto my-10 relative'
      >
        <h1 className='text-4xl font-semibold mb-5 text-center'>All Games - {sortedGames.length}</h1>

  
        <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
          {/* Sort */}
          <div>
            <label className="mr-2 font-medium">Sort by Ratings:</label>
            <select
              className="border px-3 py-1 rounded"
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
            >
              <option value="asc">Ascending</option>
              <option value="desc">Descending</option>
            </select>
          </div>

          {/* Filter */}
          <div>
            <label className="mr-2 font-medium">Filter by Category:</label>
            <select
              className="border px-3 py-1 rounded"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Game Cards */}
        <div className='grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4'>
          {sortedGames.map(game => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      </motion.main>

    </div>
  );
};

export default GameGallery;
