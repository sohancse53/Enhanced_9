import { Star } from 'lucide-react';
import React from 'react';
import { Link } from 'react-router';
import { easeInOut, motion } from 'motion/react';
const GameCard = ({game}) => {

    return (
       <motion.div
       initial={{
        y:1,
        opacity:0.0,
        scale:0.8
       }}
       whileHover={{
        scale:1.03,
        transitionDuration:easeInOut
       }}
       whileInView={{
        y:0,
        opacity:1,
        scale:1,
       }}
       transition={{
        duration:0.5,
        ease:easeInOut
       }}

       className="bg-white rounded-3xl overflow-hidden shadow-md border border-gray-200 hover:shadow-2xl  flex flex-col">
      
      {/* Cover Photo */}
      <div className="relative flex-1">
        <img
          src={game.coverPhoto}
          alt={game.title}
          className="w-full h-48 object-cover rounded-t-3xl transition-all duration-500 hover:scale-105"
        />
        <div className="absolute top-3 left-3 text-xs bg-blue-600 text-white px-3 py-1 rounded-full shadow-md">
          {game.category}
        </div>
      </div>

      {/* Content */}
      <div className="p-5 text-gray-800">
        <h2 className="text-lg font-semibold mb-1 hover:text-blue-600 transition-colors">
          {game.title}
        </h2>

        <div className="flex items-center gap-1 text-yellow-500 mb-2">
          <Star className="w-4 h-4 fill-yellow-400" />
          <span className="text-sm">{game.ratings}</span>
        </div>

        <p className="text-sm text-gray-600 mb-1">
          Developer: <span className="text-gray-900 font-medium">{game.developer}</span>
        </p>

        <p className="text-xs text-gray-500 mb-4 flex-1">{game.players}</p>

        <Link
          to={`/gameDetails/${game.id}`}
          
         
          className="block w-full text-center bg-gradient-to-r from-blue-500 to-indigo-600 py-2 rounded-xl font-semibold text-white shadow hover:shadow-lg hover:from-indigo-500 hover:to-blue-600 transition-all"
        >
          View Details
        </Link>
      </div>
    </motion.div>
    );
};

export default GameCard;




// {
//     "id": "6",
//     "title": "Among Us",
//     "coverPhoto": "https://example.com/images/amongus.png",
//     "category": "Party",
//     "downloadLink": "https://innersloth.com/gameAmongUs.php",
//     "description": "Among Us is a multiplayer game of teamwork and betrayal where players work together — unless you're the imposter.",
//     "ratings": "4.3",
//     "developer": "Innersloth"
// }