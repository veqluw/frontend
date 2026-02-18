import { Link } from 'react-router-dom';

export default function Navbar() {
    const token = localStorage.getItem('accessToken');
    const logout = () => {
        localStorage.clear();
        window.location.href = '/auth';
    }

    return (
        <nav className="navbar navbar-expand-lg navbar-light bg-light mb-4">
            <div className="container">
                <Link className="navbar-brand" to="/">MyApp</Link>
                {token && <div className="ms-auto">
                    <Link className="btn btn-outline-primary me-2" to="/orders">Orders</Link>
                    <Link className="btn btn-outline-success me-2" to="/payments">Payments</Link>
                    <button className="btn btn-outline-danger" onClick={logout}>Logout</button>
                </div>}
            </div>
        </nav>
    )
}
