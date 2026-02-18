import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AuthPage from './pages/AuthPage';
import OrdersPage from './pages/OrdersPage';
import PaymentsPage from './pages/PaymentsPage';
import Navbar from './components/Navbar';
import { PrivateRoute } from './routes';

function App() {
    return (
        <Router>
            <Navbar />
            <Routes>
                <Route path="/auth" element={<AuthPage />} />
                <Route path="/orders" element={<PrivateRoute><OrdersPage /></PrivateRoute>} />
                <Route path="/payments" element={<PrivateRoute><PaymentsPage /></PrivateRoute>} />
                <Route path="*" element={<AuthPage />} />
            </Routes>
        </Router>
    )
}

export default App;
