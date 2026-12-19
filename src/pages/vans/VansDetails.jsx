import { useState, useEffect } from "react"
import { Link, useParams } from "react-router-dom"
import { supabase } from "../../supabase"

export default function VansDetails() {
    const { id } = useParams()
    const [van, setVan] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        async function loadVan() {
            const { data, error } = await supabase
                .from("vans")
                .select("*")
                .eq("id", id)
                .single()

            if (error) {
                setError(error.message)
            } else {
                setVan(data)
            }
            setLoading(false)
        }

        loadVan()
    }, [id])

    if (loading) {
        return <h2 className="van-list-status">Loading van details...</h2>
    }

    if (error) {
        return <h2 className="van-list-status">Error: {error}</h2>
    }

    if (!van) {
        return <h2 className="van-list-status">Van not found.</h2>
    }

    const imageSrc = van.imageUrl ?? van.imageurl

    return (
        <div className="van-detail-container">
            <Link to="/vans" className="back-button">
                &larr; <span>Back to all vans</span>
            </Link>
            <div className="van-detail">
                {imageSrc && <img src={imageSrc} alt={van.name} />}
                <i className={`van-type ${van.type} selected`}>{van.type}</i>
                <h2>{van.name}</h2>
                <p className="van-price"><span>${van.price}</span>/day</p>
                <p>{van.description}</p>
                <button className="link-button">Rent this van</button>
            </div>
        </div>
    )
}
