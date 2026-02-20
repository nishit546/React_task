import { useState, useEffect } from 'react'
import MealCard from '../components/MealCard'

const LikedMealsPage = ({ likedMeals, toggleLike }) => {
    const [meals, setMeals] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchLikedMeals = async () => {
            if (likedMeals.length === 0) {
                setMeals([])
                setLoading(false)
                return
            }

            setLoading(true)
            try {
                const mealPromises = likedMeals.map(id =>
                    fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
                        .then(res => res.json())
                )
                const results = await Promise.all(mealPromises)
                const fetchedMeals = results.map(data => data.meals[0])
                setMeals(fetchedMeals)
            } catch (err) {
                console.error(err)
            } finally {
                setLoading(false)
            }
        }
        fetchLikedMeals()
    }, [likedMeals])

    if (loading) return (
        <div className="container" style={{ animation: 'fadeIn 0.5s ease-out' }}>
            <div className="loading">
                <div className="spinner"></div>
                Loading your favorites...
            </div>
        </div>
    )

    return (
        <div className="container" style={{ animation: 'fadeIn 0.5s ease-out' }}>
            <div style={{ textAlign: 'center', marginBottom: '3rem', marginTop: '1rem' }}>
                <h1 className="hero-title" style={{ fontSize: '2.5rem' }}>Your Liked Meals</h1>
                <p className="hero-subtitle">
                    All your saved recipes in one place.
                </p>
            </div>
            {meals.length === 0 ? (
                <p style={{ marginTop: '2rem', textAlign: 'center', fontSize: '1.2rem' }}>
                    No liked meals yet.
                </p>
            ) : (
                <div className="grid">
                    {meals.map(meal => (
                        <MealCard
                            key={meal.idMeal}
                            meal={meal}
                            isLiked={true}
                            onToggleLike={toggleLike}
                            isLikedPage={true}
                        />
                    ))}
                </div>
            )}
        </div>
    )
}

export default LikedMealsPage
