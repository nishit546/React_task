import { useState, useEffect, useCallback } from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import SearchPage from './pages/SearchPage'
import MealDetailsPage from './pages/MealDetailsPage'
import CategoriesPage from './pages/CategoriesPage'
import LikedMealsPage from './pages/LikedMealsPage'

function App() {
  const [likedMeals, setLikedMeals] = useState(() => {
    const saved = localStorage.getItem('likedMeals')
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    localStorage.setItem('likedMeals', JSON.stringify(likedMeals))
  }, [likedMeals])

  const [toasts, setToasts] = useState([])

  const addToast = useCallback((message) => {
    const id = Date.now()
    setToasts(prev => [...prev, { id, message }])
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id))
    }, 3000)
  }, [])

  const toggleLike = (mealId) => {
    setLikedMeals(prev => {
      if (prev.includes(mealId)) {
        addToast('Removed from favorites')
        return prev.filter(id => id !== mealId)
      }
      addToast('Added to favorites! ❤️')
      return [...prev, mealId]
    })
  }

  return (
    <>
      <Navbar likedCount={likedMeals.length} />
      <Routes>
        <Route path="/" element={<SearchPage likedMeals={likedMeals} toggleLike={toggleLike} />} />
        <Route path="/meal/:id" element={<MealDetailsPage likedMeals={likedMeals} toggleLike={toggleLike} />} />
        <Route path="/categories" element={<CategoriesPage />} />
        <Route path="/liked" element={<LikedMealsPage likedMeals={likedMeals} toggleLike={toggleLike} />} />
      </Routes>

      <div className="toast-container">
        {toasts.map(toast => (
          <div key={toast.id} className="toast">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
            {toast.message}
          </div>
        ))}
      </div>
    </>
  )
}

export default App
