import { useContext, useEffect } from "react";
import { auth } from "../../firebase/firebase";
import React, { useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
// Create a context for authentication
// This will allow us to provide authentication state throughout the app

const Authcontext = React.createContext();

export function useAuth() {
    return useContext(Authcontext);
}

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const[loggedIn, setLoggedIn] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() =>{
        const unsubscribe = onAuthStateChanged(auth, initializeUser)
        return unsubscribe;
    },[])

    async function initializeUser(user) {
        if (user){
            setUser({... user});
            setLoggeedIn(true);
        } else {
            setUser(null);
            setLoggedIn(false);
        
        }
        setLoading(false);
    }

    const value = {
        user,
        loggedIn,
        loading,
    }

    return(
        <Authcontext.Provider value={value}>
            {!loading && children}
        </Authcontext.Provider>
    )
}