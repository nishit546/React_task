import { Link } from 'react-router-dom'

const MealCard = ({ meal, isLiked, onToggleLike, isLikedPage }) => {
    return (
        <div className="card">
            <img src={meal.strMealThumb} alt={meal.strMeal} className="card-img" />
            <div className="card-content">
                <h3>{meal.strMeal}</h3>
                <p style={{ color: '#666', marginBottom: '1rem' }}>{meal.strCategory}</p>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <Link to={`/meal/${meal.idMeal}`} className="btn btn-outline">
                        View Details
                    </Link>
                    <button
                        onClick={() => onToggleLike(meal.idMeal)}
                        className={`btn ${isLiked || isLikedPage ? 'btn-primary' : 'btn-outline'}`}
                    >
                        {isLikedPage ? 'Remove' : (isLiked ? 'Liked' : 'Like')}
                    </button>
                </div>
            </div>
        </div>
    )
}

export default MealCard
