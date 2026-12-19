import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import { supabase } from "../../supabase"

export default function VansList() {
    const [vans, setVans] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        async function loadVans() {
            const { data, error } = await supabase
                .from("vans")
                .select("*")
                .order("id", { ascending: true })

            if (error) {
                setError(error.message)
            } else {
                setVans(data ?? [])
            }
            setLoading(false)
        }

        loadVans()
    }, [])

    if (loading) {
        return <h2 className="van-list-status">Loading vans...</h2>
    }

    if (error) {
        return <h2 className="van-list-status">Error: {error}</h2>
    }

    return (
        <div className="van-list-container">
            <h1>Explore our van options</h1>
            {vans.length === 0 ? (
                <p>No vans found. Check that your Supabase `vans` table has rows and a public SELECT policy (RLS).</p>
            ) : (
                <div className="van-list">
                    {vans.map((van) => {
                        const imageSrc = van.imageUrl ?? van.imageurl
                        return (
                            <div key={van.id} className="van-tile">
                                <Link to={`/vans/${van.id}`}>
                                    {imageSrc && <img src={imageSrc} alt={van.name} />}
                                    <div className="van-info">
                                        <h3>{van.name}</h3>
                                        <p>${van.price}<span>/day</span></p>
                                    </div>
                                    <i className={`van-type ${van.type} selected`}>{van.type}</i>
                                </Link>
                            </div>
                        )
                    })}
                </div>
            )}
        </div>
    )
}
