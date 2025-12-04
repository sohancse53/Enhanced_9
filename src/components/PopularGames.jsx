import React from 'react';
import GameCard from './GameCard';
import { motion } from 'motion/react';
import { div } from 'motion/react-client';
import { Link } from 'react-router';
import { MdKeyboardDoubleArrowRight, MdOutlineReadMore } from 'react-icons/md';
const PopularGames = ({games}) => {
    let sortedGames = games.sort((a,b)=>{return parseFloat(b.ratings) - parseFloat(a.ratings)})
    // console.log(sortedGames);
    sortedGames = sortedGames.slice(0,4);

    return (
       <div>
         <motion.div
        initial={{
        opacity:0,
        x:102,
       }}
       whileInView={{
        x:0,
        opacity:1,
       }}
       transition={{
        duration:0.5,
        ease:"easeInOut",

       }}
        className='mt-10'
        >
            <h1 className='text-4xl font-semibold text-center my-10  underline '>Popular Games</h1>
           <div className='grid grid-cols-1 md:grid-cols-4  gap-4'>
             {
                sortedGames.map(game=><GameCard key={game.id} game={game}/>)
            }
           </div>

        </motion.div>

        <Link
  to="/gamegallery"
  className="flex justify-center mt-8"
>
  <button className="btn btn-outline">
    View More <MdKeyboardDoubleArrowRight size={20} />
  </button>
</Link>

       
       </div>
    );
};

export default PopularGames;