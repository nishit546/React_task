import { useState, useEffect } from 'react'

const CategoriesPage = () => {
    const [categories, setCategories] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const res = await fetch('https://www.themealdb.com/api/json/v1/1/categories.php')
                const data = await res.json()
                setCategories(data.categories || [])
            } catch (err) {
                console.error(err)
            } finally {
                setLoading(false)
            }
        }
        fetchCategories()
    }, [])

    if (loading) return (
        <div className="container" style={{ animation: 'fadeIn 0.5s ease-out' }}>
            <div className="loading">
                <div className="spinner"></div>
                Loading categories...
            </div>
        </div>
    )

    return (
        <div className="container" style={{ animation: 'fadeIn 0.5s ease-out' }}>
            <div style={{ textAlign: 'center', marginBottom: '3rem', marginTop: '1rem' }}>
                <h1 className="hero-title" style={{ fontSize: '2.5rem' }}>Meal Categories</h1>
                <p className="hero-subtitle">
                    Browse meals by distinct types and cuisines.
                </p>
            </div>
            <div className="grid">
                {categories.map(cat => (
                    <div key={cat.idCategory} className="card">
                        <div className="card-img-wrapper" style={{ padding: '1.5rem', background: 'var(--bg)' }}>
                            <img src={cat.strCategoryThumb} alt={cat.strCategory} className="card-img" style={{ objectFit: 'contain' }} />
                        </div>
                        <div className="card-content">
                            <h3>{cat.strCategory}</h3>
                            <p style={{ fontSize: '0.9rem', color: '#666', marginTop: '0.5rem' }}>
                                {cat.strCategoryDescription.substring(0, 100)}...
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default CategoriesPage
