import { createBrowserRouter, redirect } from "react-router";
import MainLayout from "../layouts/MainLayout";
import Home from "../pages/Home"
import Blog from "../pages/Blog"
import Profile from "../pages/Profile"
import Book from "../pages/Book";
import Login from "../pages/Login"
import AboutUS from "../pages/AboutUS";
import BestSeller from "../pages/BestSeller";
import Contact from "../pages/Contact";
import AuthLayout from "../layouts/AuthLayout";
import * as AuthService from "../services/auth.service" 
import CMSlayoout from "../layouts/CMSlayoout";
import NotFound from "../pages/NotFound";
import Books from "../pages/Dashboard/moderator/books/page";
export const router=createBrowserRouter([
    {
        path:"/",
        element:(
            <MainLayout/>
        ),
        children:[
            {
                index:true,
                element:<Home/>
            },
            {
                path:"/blog",
                element:<Blog/>
            },
            {
                path:"/pofile",
                element:<Profile/>
            },
            {
                path:"/book/:bookName",
                element:<Book/>
            },
            {
                path:"/aboutUs",
                element:<AboutUS/>
            },
            {
                path:"/bestSeller",
                element:<BestSeller/>
            },
            {
                path:"/contact",
                element:<Contact/>
            },{
                path:"auth",
                element:<AuthLayout/>,
                children:[
                    {index:true,element:<Login/>}
                ]
            },{

                path:"*",
                element:<NotFound/>
            }
        ]
    },

    {
        path:"/dashboard",
        element:<CMSlayoout/>,
        children:[
            {
                path:"moderator",
                // loader:async()=>{
                //     try{
                //         const {data}=await AuthService.getMe()

                //         if (!data.data.user.roles.includes('USER')){
                //             return redirect("/forbidden")
                //         }

                //         return data
                //     }
                //     catch(err){
                //         return redirect("/auth")
                //     }
                // },
                children:[
                    {index:true,loader:()=> redirect("home")},
                    {path:"home",element:<div>HOME PAGE</div>},
                    {path:"orders"},
                    {path:"books",element:<Books/>},
                    {path:"offs"}
                ]
            }
        ]
    }
    

])