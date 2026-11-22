import { CiLogout } from "react-icons/ci";
import AuthContext from "../../../context/AuthContext";
import { useNavigate } from "react-router";
import { useContext } from "react";

function Logout() {
    const {logout,refreshUser}=useContext(AuthContext);
    const navigate=useNavigate();
  const handleLogout = async() => {
    try{
      await logout()
    }  catch(err){

    }finally{
      refreshUser();
      navigate("/auth", {replace:true});
    }
  }
  return (
    <div>
      <div className="flex gap-3 items-center px-15 text-xl hover:bg-red-500/10 py-3 rounded-2xl cursor-pointer mt-5 mx-2" onClick={handleLogout}>
        <CiLogout color="red" size={25}/>
        <span>خروج از حساب</span>
      </div>
    </div>
  )
}

export default Logout