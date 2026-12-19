
import { Outlet, Link } from "react-router-dom"
export default function Layout() {
    return (
        <>
            <header>
                <Link className="site-logo" to="/">#VanLife</Link>
                <nav>
                    <Link to="/host">Host</Link>
                    <Link to="/about">About</Link>
                    <Link to="/vans">Vans</Link>
                </nav>
            </header>
            <main>
                <Outlet />
            </main>
            <footer>&#169; 2022 #VANLIFE</footer>
        </>
    )
}