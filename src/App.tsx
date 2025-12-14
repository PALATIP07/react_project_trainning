import './App.css'
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import User_page from "./pages/User_page";
import UserDetail from './pages/UserDetail';


  

function App() {
  return (
    <BrowserRouter>
      <nav className='navbar'>
        <div className='nav-container'>
          <Link to="user/" className='nav-logo'>
            My website
          </Link>
          <ul className='nav-menu'>
            <li>
              <Link to="user/" className='nav-link'>
                User</Link>
            </li>
          </ul>
          <button className='menu-btn'>=</button>
        </div>
      </nav>
      <Routes>
        <Route path="/user/" element={<User_page />}/>
        <Route path="/user/:id" element={<UserDetail/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App
