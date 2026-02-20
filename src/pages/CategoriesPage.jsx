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

    if (loading) return <div className="loading">Loading categories...</div>

    return (
        <div className="container">
            <h1>Meal Categories</h1>
            <div className="grid">
                {categories.map(cat => (
                    <div key={cat.idCategory} className="card">
                        <img src={cat.strCategoryThumb} alt={cat.strCategory} className="card-img" />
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
