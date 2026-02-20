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

    if (loading) return (
        <div className="container" style={{ animation: 'fadeIn 0.5s ease-out' }}>
            <div className="loading">
                <div className="spinner"></div>
                Loading meal details...
            </div>
        </div>
    )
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
                style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem' }}
            >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="19" y1="12" x2="5" y2="12"></line>
                    <polyline points="12 19 5 12 12 5"></polyline>
                </svg>
                Back
            </button>
            <div className="meal-details-wrapper">
                <div className="meal-details">
                    <img src={meal.strMealThumb} alt={meal.strMeal} className="meal-details-img" />
                    <div className="meal-details-content">
                        <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem', lineHeight: '1.2' }}>{meal.strMeal}</h1>
                        <div style={{ margin: '1rem 0', display: 'flex', gap: '0.8rem' }}>
                            <span className="badge">{meal.strCategory}</span>
                            <span className="badge">{meal.strArea}</span>
                        </div>

                        <h3 style={{ marginTop: '2rem', marginBottom: '1rem' }}>Ingredients:</h3>
                        <ul style={{ margin: '1rem 0', paddingLeft: '1.5rem', color: 'var(--text-muted)' }}>
                            {ingredients.map((ing, index) => (
                                <li key={index} style={{ marginBottom: '0.5rem' }}>{ing}</li>
                            ))}
                        </ul>

                        <h3 style={{ marginTop: '2rem', marginBottom: '1rem' }}>Instructions:</h3>
                        <p style={{ margin: '1rem 0', whiteSpace: 'pre-line', color: 'var(--text-main)', lineHeight: '1.8' }}>
                            {meal.strInstructions}
                        </p>

                        <button
                            onClick={() => toggleLike(meal.idMeal)}
                            className={`btn ${isLiked ? 'btn-primary' : 'btn-outline'}`}
                            style={{ marginTop: '2rem', width: '100%', padding: '1rem' }}
                        >
                            {isLiked ? (
                                <>
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
                                    Saved to Favorites
                                </>
                            ) : (
                                <>
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
                                    Save to Favorites
                                </>
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default MealDetailsPage
