import React, { Children, use } from 'react';
import { AuthContext } from '../provider/AuthContext';
import { Navigate, useLocation } from 'react-router';
import LoadingSpinner from '../components/LoadingSpinner';

const PrivateRoute = ({children}) => {
    const location = useLocation();
    // console.log(location);
    
    const {user,loading} = use(AuthContext);
    if(loading){
        return <LoadingSpinner/>
    }
 if(user){
    return children; 
 }

 return <Navigate state={location.pathname} to="/auth/login"></Navigate>
};

export default PrivateRoute;