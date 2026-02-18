import { useState } from 'react';
import api, { setAuthToken } from '../api/api';

export default function AuthPage() {
    const [isLogin, setIsLogin] = useState(true);
    const [form, setForm] = useState({
        username:'', password:'', name:'', surname:'', birthDate:'', email:''
    });
    const [error, setError] = useState('');

    const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async e => {
        e.preventDefault();
        try {
            if(isLogin){
                const res = await api.post('/auth/login', {
                    username: form.username, password: form.password
                });
                localStorage.setItem('accessToken', res.data.accessToken);
                localStorage.setItem('userId', res.data.userId);
                setAuthToken(res.data.accessToken);
                window.location.href = '/orders';
            } else {
                await api.post('/api/user/registration', {
                    name: form.name,
                    surname: form.surname,
                    birthDate: form.birthDate,
                    email: form.email
                });
                alert('Registered! Now login.');
                setIsLogin(true);
            }
        } catch(err) {
            setError(err.response?.data?.message || 'Something went wrong');
        }
    }

    return (
        <div className="container mt-5" style={{ maxWidth: '400px' }}>
            <h3>{isLogin ? 'Login' : 'Register'}</h3>
            {error && <div className="alert alert-danger">{error}</div>}
            <form onSubmit={handleSubmit}>
                {!isLogin && <>
                    <input type="text" name="name" placeholder="Name" className="form-control mb-2" onChange={handleChange}/>
                    <input type="text" name="surname" placeholder="Surname" className="form-control mb-2" onChange={handleChange}/>
                    <input type="date" name="birthDate" placeholder="Birth Date" className="form-control mb-2" onChange={handleChange}/>
                    <input type="email" name="email" placeholder="Email" className="form-control mb-2" onChange={handleChange}/>
                </>}
                <input type="text" name="username" placeholder="Username" className="form-control mb-2" onChange={handleChange}/>
                <input type="password" name="password" placeholder="Password" className="form-control mb-2" onChange={handleChange}/>
                <button type="submit" className="btn btn-primary">{isLogin ? 'Login' : 'Register'}</button>
            </form>
            <button className="btn btn-link mt-2" onClick={()=>setIsLogin(!isLogin)}>
                {isLogin ? 'Switch to Register' : 'Switch to Login'}
            </button>
        </div>
    )
}
