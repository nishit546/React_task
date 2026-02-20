import { NavLink } from 'react-router-dom'

const Navbar = ({ likedCount }) => {
  return (
    <nav className="navbar">
      <div className="logo">
        <h2 style={{ color: '#ff4757' }}>Meal Explorer</h2>
      </div>
      <ul className="nav-links">
        <li>
          <NavLink to="/" end>Search</NavLink>
        </li>
        <li>
          <NavLink to="/categories">Categories</NavLink>
        </li>
        <li>
          
          <NavLink to="/liked">
            Liked Meals ({likedCount})
          </NavLink>
        </li>
      </ul>
    </nav>
  )
}

export default Navbar