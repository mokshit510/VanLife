import { Link, Outlet } from "react-router-dom";

export default function HostLayout() {
    return (
        <>
            <dir>
                <h1>some information</h1>
            </dir>
            <nav>
                <Link to=".">Details</Link>
                <Link to="pricing">Pricing</Link>
                <Link to="photos">Photos</Link>
            </nav>
            <div>
                <Outlet />
            </div>
        </>
    );
}