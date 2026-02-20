import { Link } from 'react-router-dom'

const MealCard = ({ meal, isLiked, onToggleLike, isLikedPage }) => {
    return (
        <div className="card">
            <div className="card-img-wrapper">
                <img src={meal.strMealThumb} alt={meal.strMeal} className="card-img" loading="lazy" />
            </div>
            <div className="card-content">
                <h3>{meal.strMeal}</h3>
                <span className="card-category">{meal.strCategory}</span>
                <div style={{ display: 'flex', gap: '0.5rem', marginTop: 'auto' }}>
                    <Link to={`/meal/${meal.idMeal}`} className="btn btn-outline" style={{ flex: 1, padding: '0.6rem 0' }}>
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
