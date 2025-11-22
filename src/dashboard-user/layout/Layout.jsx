import RightSide from "../common/rightbar/RightSide"
import Sidebar from "../common/sidebar/Sidebar"
import Dashboard from "../dashboard/Dashboard"
import './Layout.css'

const Layout = () => {
  return (
    <div className="layout-container">
        <Sidebar/>
        <Dashboard/>
        <RightSide/>

    </div>
  )
}

export default Layout