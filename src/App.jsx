import Sidebar from "./dashboard-user/common/sidebar/Sidebar"
import {BrowserRouter, Routes, Route} from 'react-router-dom'
import Dashboard from "./dashboard-user/dashboard/Dashboard"
import Layout from "./dashboard-user/layout/Layout"
import Distribution_layout from "./dashboard-user/dashboard/distribution-layout/Distribution_layout"
import Distribution from "./dashboard-user/distribution/Distribution"


const App = () => {
  return (
    <div>
      <BrowserRouter>
        {/* <Sidebar/> */}
      <Routes>
        <Route path="/dashboard" element={<Dashboard/>}/>
         <Route path="/distribution" element={<Distribution/>}/>
        <Route path="/" element={<Layout/>}/>
         <Route path="/dist" element={<Distribution_layout/>}/>
      </Routes>
      </BrowserRouter>
      
    </div>
  )
}

export default App