import {createBrowserRouter,RouterProvider} from "react-router-dom";
import './App.css';
import Login from "./components/Login.jsx";
import Signup from "./components/Signup.jsx";
import HomePage from "./components/HomePage.jsx";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import io from "socket.io-client";
import { setSocket } from "./redux/socketSlice.js";
import { setOnlineUsers } from "./redux/userSlice.js";
const router=createBrowserRouter([
  {
    path:'/',
    element:<HomePage/>
  },
  {
    path:'/register',
    element:<Signup/>
  },
  {
    path:'/Login',
    element:<Login/>
  },
])
function App() {
  //const [socket,setSocket]=useState(null);
  const {authUser} = useSelector(store=>store.user);
  const {socket}=useSelector(store=>store.socket);
  const dispatch = useDispatch();
  useEffect(()=>{
    if(authUser){
      const socketio=io('http://localhost:8080',{
      query:{
       userId:authUser._id 
      }
      });
     dispatch(setSocket(socketio));
     socketio?.on('getOnlineUsers',(onlineUsers)=>{
       dispatch(setOnlineUsers(onlineUsers))
     });
     return ()=> socketio.close();
    }
    else{
      if(socket){
        socket.close();
        // dispatch(setSocket(onlineUsers))
        dispatch(setSocket(null));
      }};
  },[authUser]);
//}, [authUser, dispatch, socket]);
  return (
    <div className="p-4 h-screen flex items-center justify-center">
        <RouterProvider router={router}/>
    </div>
  );
}
export default App;
