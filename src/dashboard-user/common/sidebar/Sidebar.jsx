import Data from '../sidebar/data/Data'
import {Link} from 'react-router-dom'
import MenuIcon from '@mui/icons-material/Menu';
import logo from '../../../assets/Group 33690.png'

import './Sidebar.css'

const Sidebar =()=>{
    return(
        <div className='container'>
            <img src={logo} alt=""  className='logo'/>
            <div className='bar' style={{display: "none"}}>
                <MenuIcon/>
            </div>
            {Data.map((item)=>{
                return(
                    <div key={item.id} className='inner-elemet'>
                        <div className='sidebar'>
                            
                             <Link to={item.path} className='new'>
                             <img src={item.icon} alt="icon-image" />
                             <div>{item.heading}</div>
                             </Link> 
                        </div>
                        
                    </div>
                )
            })}
        </div>
    )
}

export default Sidebar