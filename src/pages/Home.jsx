import React from 'react';
import Banner from '../components/Banner';
import PopularGames from '../components/PopularGames';
import { useLoaderData, useNavigation } from 'react-router';
import NewsLetter from '../components/NewsLetter';
import LoadingSpinner from '../components/LoadingSpinner';
import Blogs from '../components/Blogs';
import Promo from '../components/Promo';

const Home = () => {
    const games = useLoaderData();
    // console.log(games);
    
    const navigation = useNavigation();
    if(navigation.state === 'loading'){
        return <LoadingSpinner/>
    }
    return (
        <div>
            <title>Home</title>
           
          <div className=' space-y-14'>
          <Banner/>
             <PopularGames games={games}/>
            <Blogs games={games}/>
            <Promo/>
           <NewsLetter/>

          </div>
        </div>
    );
};

export default Home;