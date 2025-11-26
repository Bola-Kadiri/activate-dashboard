

import RightSide from '../../common/rightbar/RightSide'
import Sidebar from '../../common/sidebar/Sidebar'
import Distribution from '../../distribution/Distribution'
import './Distribution_layout.css'

const Distribution_layout = () => {
  return (
    <div className="distribution-layout-container">
        <Sidebar/>
        <Distribution/>
        <RightSide/>

    </div>
  )
}

export default Distribution_layout