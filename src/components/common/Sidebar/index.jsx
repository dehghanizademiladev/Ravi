import ModeratorLinks from "../../Templates/Dashboard/ModeratorLinks"
import Logout from "../../Templates/Dashboard/Logout"
function index() {
  return (
    <aside className="bg-white/35 h-screen shadow-xl">
      <ModeratorLinks/>
      <Logout/>
    </aside>
  )
}

export default index