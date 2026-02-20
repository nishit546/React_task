import { NavLink, useNavigate } from 'react-router-dom'
import { useState } from 'react'
const Navbar = ({ likedCount }) => {
  const navigate = useNavigate()
  const [loadingRandom, setLoadingRandom] = useState(false)

  const handleSurpriseMe = async () => {
    setLoadingRandom(true)
    try {
      const res = await fetch('https://www.themealdb.com/api/json/v1/1/random.php')
      const data = await res.json()
      if (data.meals && data.meals.length > 0) {
        navigate(`/meal/${data.meals[0].idMeal}`)
      }
    } catch (err) {
      console.error('Error fetching random meal:', err)
    } finally {
      setLoadingRandom(false)
    }
  }

  return (
    <nav className="navbar">
      <div className="nav-brand" style={{ cursor: 'pointer' }} onClick={() => navigate('/')}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="url(#gradient)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ff4757" />
              <stop offset="100%" stopColor="#ffa502" />
            </linearGradient>
          </defs>
          <path d="M12 2v20"></path>
          <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
        </svg>
        Meal Explorer
      </div>
      <ul className="nav-links">
        <li>
          <NavLink to="/" end>Explore</NavLink>
        </li>
        <li>
          <NavLink to="/categories">Categories</NavLink>
        </li>
        <li>
          <NavLink to="/liked">
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill={likedCount > 0 ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
              Liked ({likedCount})
            </span>
          </NavLink>
        </li>
        <li>
          <button
            className="btn btn-primary"
            style={{ padding: '0.5rem 1.2rem', fontSize: '0.9rem' }}
            onClick={handleSurpriseMe}
            disabled={loadingRandom}
          >
            {loadingRandom ? 'Finding...' : 'Surprise Me ✨'}
          </button>
        </li>
      </ul>
    </nav>
  )
}

export default Navbar