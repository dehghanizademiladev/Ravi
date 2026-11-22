import { useEffect, useState } from "react"
import AuthContext from "./AuthContext"
import * as AuthService from "../services/auth.service"
function AuthProvider({children}) {
    const [user,setUser]=useState(true);
    const [loading,setLoading]=useState(false);
    const initAuth= async()=>{
            try{
                setLoading(true);
                const response=await AuthService.getMe();
                console.log(response)
                setUser(response.data.data.user);
            }

        catch (err){
            setUser(null);
        }finally{
            setLoading(false)
        }
        }
    useEffect(()=>{
        
  initAuth()
},[])

const refreshUser=async ()=>{
     initAuth();
}

const logout=async()=>{
    try{
        setLoading(true);
        const response = await AuthService.logout();
        setUser(null);
    } catch (err) {
        console.error("Error occurred while logging out:", err);
    } finally {
        setLoading(false);
        setUser(null);
    }
}

const value={
    user,loading,refreshUser,logout
}
return <AuthContext.Provider value={value}>
    {children}
  </AuthContext.Provider>
}

export default AuthProvider