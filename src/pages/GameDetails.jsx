import { Download, Star, Users } from 'lucide-react';
import React, { use, useEffect, useState } from 'react';
import { useLoaderData, useParams } from 'react-router';
import { getFromLocalStorage, setToLocalStorage,updateLocalStorage } from '../utils/localStorage/LocalStorage';
import { toast } from 'react-toastify';
import { AuthContext } from '../provider/AuthContext';

const GameDetails = () => {
  const [install,setInstall]=useState(false);
    const [game,setGame] = useState(null);
    const {id} = useParams();
    const games = useLoaderData();
    const {user} = use(AuthContext)
    useEffect(()=>{
        const singleGame = games.find(g=>g.id == id);
        // console.log(singleGame);
        setGame(singleGame);
    },[games,id])
    
    useEffect(()=>{
      const arr = getFromLocalStorage();
      console.log(arr);
      const check = arr.some(g=>g.id == game?.id)
      console.log(check);
      if(check){
        setInstall(true);
      }
    },[game])
 
   const  handleInstall = (game)=>{
    if(!user){
      toast.error('you must login first')
      return
    }
      setToLocalStorage(game);
        toast.success("Install Successful");
      setInstall(true)
    }


    const handleUnInstall = (game)=>{
      updateLocalStorage(game.id);
      toast.error("Uninstall Successful");
      setInstall(false)
    }
    

    return (
         <div className="min-h-screen bg-gray-50 text-gray-800 p-6 md:p-12">
      {/* Header Banner */}
         <title>Game Details</title>
      <div className="relative w-full h-64 md:h-96 rounded-3xl overflow-hidden shadow-lg">
        <img
          src={game?.coverPhoto}
          alt={game?.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
        <div className="absolute bottom-6 left-6 text-white">
          <h1 className="text-3xl md:text-4xl font-bold drop-shadow-md">
            {game?.title}
          </h1>
          <div className="mt-2 flex items-center gap-2">
            <span className="bg-blue-600 px-3 py-1 rounded-full text-xs font-semibold">
              {game?.category}
            </span>
            <div className="flex items-center gap-1 text-yellow-400">
              <Star className="w-4 h-4 fill-yellow-400" />
              <span className="text-sm">{game?.ratings}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Game Info Section */}
      <div className="mt-10 grid md:grid-cols-3 gap-10">
        {/* Left: Description */}
        <div className="md:col-span-2 bg-white rounded-2xl p-8 shadow-sm border border-gray-200">
          <h2 className="text-2xl font-semibold mb-3 text-gray-900">About the Game</h2>
          <p className="text-gray-600 leading-relaxed mb-6">{game?.description}</p>

         

         <div className='flex gap-5 flex-col sm:flex-row'>
           <a
            href={game?.downloadLink}
            target="_blank"
            
            className="text-center bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-indigo-500 hover:to-blue-600 transition-all shadow-md"
          >
            Play Now 🎮
          </a>
         <div>
            {
              install?
               <button onClick={()=>handleUnInstall(game)}   className='text-center bg-gradient-to-r from-teal-500 to-green-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-green-500 hover:to-teal-600 transition-all shadow-md cursor-pointer'>Uninstall</button>
              : 

              <button  onClick={()=>handleInstall(game)} className='text-center bg-gradient-to-r from-teal-500 to-green-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-green-500 hover:to-teal-600 transition-all shadow-md cursor-pointer'>install</button>
            }
         </div>
         </div>

        </div>

        {/* Right: Game Info */}
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Game Info</h3>
          <ul className="space-y-3 text-sm text-gray-600">
            <li>
              <span className="font-medium text-gray-900">Developer:</span> {game?.developer}
            </li>
            <li>
              <span className="font-medium text-gray-900">Genre:</span> {game?.category}
            </li>
            <li>
              <span className="font-medium text-gray-900">Rating:</span> {game?.ratings} ⭐
            </li>
           
          </ul>
        </div>
      </div>
    </div>
    );
};

export default GameDetails;


// {
//     "id": "3",
//     "title": "Free Fire",
//     "coverPhoto": "https://example.com/images/freefire.png",
//     "category": "Battle Royale",
//     "downloadLink": "https://ff.garena.com/",
//     "description": "Free Fire is a survival shooter game where players face off against 49 others in a 10-minute battle for victory.",
//     "ratings": "4.4",
//     "developer": "Garena"
// }