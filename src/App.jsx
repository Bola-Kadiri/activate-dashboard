import Sidebar from "./dashboard-user/common/sidebar/Sidebar"
import {BrowserRouter, Routes, Route} from 'react-router-dom'
import Dashboard from "./dashboard-user/dashboard/Dashboard"
import Layout from "./dashboard-user/layout/Layout"


const App = () => {
  return (
    <div>
      <BrowserRouter>
        {/* <Sidebar/> */}
      <Routes>
        <Route path="/dashboard" element={<Dashboard/>}/>
        <Route path="/" element={<Layout/>}/>
        
      </Routes>
      </BrowserRouter>
      
    </div>
  )
}

export default App