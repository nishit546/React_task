import { useState, useEffect } from 'react'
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

  const toggleLike = (mealId) => {
    setLikedMeals(prev => {
      if (prev.includes(mealId)) {
        return prev.filter(id => id !== mealId)
      }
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
    </>
  )
}

export default App
