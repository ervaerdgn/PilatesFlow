import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Login() {
    const [isRegister, setIsRegister] = useState(false);
    const [formData, setFormData] = useState({ firstName: '', lastName: '', password: '' });
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const endpoint = isRegister ? '/api/users/register' : '/api/users/login';

        try {
            const response = await fetch(`http://localhost:8080${endpoint}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            if (response.ok) {
                const user = await response.json();
                console.log("Giriş başarılı:", user);

                navigate('/dashboard');
            } else {
                alert("Bilgiler hatalı veya kayıt başarısız.");
            }
        } catch (error) {
            console.error("Bağlantı hatası:", error);
        }
    };

    return (
        <div style={{ textAlign: 'center', marginTop: '100px' }}>
            <h2>{isRegister ? 'Yeni Kullanıcı Kaydı' : 'Sisteme Giriş Yap'}</h2>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', width: '300px', margin: '0 auto' }}>
                <input name="firstName" placeholder="Adınız" onChange={handleChange} style={{ margin: '10px 0', padding: '10px' }} required />
                <input name="lastName" placeholder="Soyadınız" onChange={handleChange} style={{ margin: '10px 0', padding: '10px' }} required />
                <input name="password" type="password" placeholder="Şifreniz" onChange={handleChange} style={{ margin: '10px 0', padding: '10px' }} required />

                <button type="submit" style={{ padding: '10px', marginTop: '10px', backgroundColor: '#4CAF50', color: 'white', border: 'none', cursor: 'pointer' }}>
                    {isRegister ? 'Kayıt Ol' : 'Giriş Yap'}
                </button>
            </form>

            <p onClick={() => setIsRegister(!isRegister)} style={{ color: 'blue', cursor: 'pointer', marginTop: '20px' }}>
                {isRegister ? 'Zaten hesabım var, Giriş Yap' : 'Hesabım yok, Kayıt Ol'}
            </p>
        </div>
    );
}

export default Login;