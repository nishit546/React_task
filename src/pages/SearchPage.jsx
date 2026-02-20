import { useState, useEffect } from 'react'
import MealCard from '../components/MealCard'

const SearchPage = ({ likedMeals, toggleLike }) => {
    const [searchTerm, setSearchTerm] = useState('')
    const [meals, setMeals] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    const fetchMeals = async (query, isLetter = false) => {
        setLoading(true)
        setError(null)
        try {
            const url = isLetter
                ? `https://www.themealdb.com/api/json/v1/1/search.php?f=${query}`
                : `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`

            const res = await fetch(url)
            const data = await res.json()
            setMeals(data.meals || [])
        } catch (err) {
            setError('Failed to fetch meals')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        // Default behavior: show meals starting with 'a'
        fetchMeals('a', true)
    }, [])

    const handleSearch = (e) => {
        e.preventDefault()
        if (searchTerm.trim()) {
            fetchMeals(searchTerm)
        }
    }

    return (
        <div className="container">
            <form onSubmit={handleSearch} className="search-container">
                <input
                    type="text"
                    placeholder="Search meal by name..."
                    className="search-input"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
                <button type="submit" className="btn btn-primary">Search</button>
            </form>

            {loading && <div className="loading">Loading meals...</div>}
            {error && <div className="error">{error}</div>}

            {!loading && !error && (
                <div className="grid">
                    {meals.length > 0 ? (
                        meals.map(meal => (
                            <MealCard
                                key={meal.idMeal}
                                meal={meal}
                                isLiked={likedMeals.includes(meal.idMeal)}
                                onToggleLike={toggleLike}
                            />
                        ))
                    ) : (
                        <p>No meals found.</p>
                    )}
                </div>
            )}
        </div>
    )
}

export default SearchPage
