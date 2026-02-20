import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'

const MealDetailsPage = ({ likedMeals, toggleLike }) => {
    const { id } = useParams()
    const navigate = useNavigate()
    const [meal, setMeal] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchDetails = async () => {
            setLoading(true)
            try {
                const res = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
                const data = await res.json()
                setMeal(data.meals ? data.meals[0] : null)
            } catch (err) {
                console.error(err)
            } finally {
                setLoading(false)
            }
        }
        fetchDetails()
    }, [id])

    if (loading) return <div className="loading">Loading details...</div>
    if (!meal) return <div className="container">Meal not found.</div>

    // Extract ingredients (min 5 as per requirement)
    const ingredients = []
    for (let i = 1; i <= 20; i++) {
        const ingredient = meal[`strIngredient${i}`]
        const measure = meal[`strMeasure${i}`]
        if (ingredient) {
            ingredients.push(`${measure} ${ingredient}`)
        }
    }

    const isLiked = likedMeals.includes(meal.idMeal)

    return (
        <div className="container">
            <button
                onClick={() => navigate(-1)}
                className="btn btn-outline"
                style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
            >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="19" y1="12" x2="5" y2="12"></line>
                    <polyline points="12 19 5 12 12 5"></polyline>
                </svg>
                Back
            </button>
            <div className="meal-details">
                <img src={meal.strMealThumb} alt={meal.strMeal} style={{ width: '100%', borderRadius: '12px' }} />
                <div>
                    <h1>{meal.strMeal}</h1>
                    <div style={{ margin: '1rem 0' }}>
                        <span className="btn btn-outline" style={{ marginRight: '1rem' }}>{meal.strCategory}</span>
                        <span className="btn btn-outline">{meal.strArea}</span>
                    </div>

                    <h3>Ingredients:</h3>
                    <ul style={{ margin: '1rem 0', paddingLeft: '1.5rem' }}>
                        {ingredients.slice(0, 5).map((ing, index) => (
                            <li key={index}>{ing}</li>
                        ))}
                    </ul>

                    <h3>Instructions:</h3>
                    <p style={{ margin: '1rem 0', whiteSpace: 'pre-line' }}>
                        {meal.strInstructions.length > 300
                            ? meal.strInstructions.substring(0, 300) + '...'
                            : meal.strInstructions}
                    </p>

                    <button
                        onClick={() => toggleLike(meal.idMeal)}
                        className={`btn ${isLiked ? 'btn-primary' : 'btn-outline'}`}
                    >
                        {isLiked ? 'Liked' : 'Like'}
                    </button>
                </div>
            </div>
        </div>
    )
}

export default MealDetailsPage
