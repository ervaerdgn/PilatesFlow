import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Login() {
    const [isRegistering, setIsRegistering] = useState(false);
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [password, setPassword] = useState('');
    const [errorMessage, setErrorMessage] = useState('');

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrorMessage('');

        const endpoint = isRegistering
            ? 'http://localhost:8080/api/users/register'
            : 'http://localhost:8080/api/users/login';

        try {
            const response = await fetch(endpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ firstName, lastName, password }),
            });

            if (response.ok) {
                const userData = await response.json();
                localStorage.setItem('user', JSON.stringify(userData));
                navigate('/dashboard', { state: { isNewUser: isRegistering } });
            }else {
                const errorText = await response.text();
                setErrorMessage(errorText || 'Bir hata oluştu. Lütfen tekrar deneyiniz.');
            }
        } catch (error) {
            setErrorMessage('Sunucuya bağlanılamadı. Backend çalışıyor mu?');
        }
    };

    const toggleMode = () => {
        setIsRegistering(!isRegistering);
        setErrorMessage('');
    };

    return (
        <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            minHeight: '100vh',
            backgroundColor: '#f4f6f8',
            fontFamily: 'sans-serif'
        }}>
            <div style={{
                width: '100%',
                maxWidth: '380px',
                padding: '32px',
                backgroundColor: '#fff',
                borderRadius: '16px',
                boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                textAlign: 'center'
            }}>
                <h2 style={{ marginBottom: '24px', color: '#333' }}>
                    {isRegistering ? 'PilatesFlow Kayıt Ol' : 'PilatesFlow Giriş Yap'}
                </h2>

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                    <input
                        type="text"
                        placeholder="Adınız"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        required
                        style={{
                            padding: '12px',
                            borderRadius: '8px',
                            border: '1px solid #ccc',
                            fontSize: '15px'
                        }}
                    />

                    <input
                        type="text"
                        placeholder="Soyadınız"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        required
                        style={{
                            padding: '12px',
                            borderRadius: '8px',
                            border: '1px solid #ccc',
                            fontSize: '15px'
                        }}
                    />

                    <input
                        type="password"
                        placeholder="Şifreniz"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        style={{
                            padding: '12px',
                            borderRadius: '8px',
                            border: '1px solid #ccc',
                            fontSize: '15px'
                        }}
                    />

                    {errorMessage && (
                        <p style={{ color: '#d32f2f', fontSize: '14px', fontWeight: 'bold', margin: '4px 0' }}>
                            {errorMessage}
                        </p>
                    )}

                    <button
                        type="submit"
                        style={{
                            padding: '12px',
                            borderRadius: '8px',
                            border: 'none',
                            backgroundColor: '#4caf50',
                            color: '#fff',
                            fontSize: '16px',
                            fontWeight: 'bold',
                            cursor: 'pointer',
                            marginTop: '6px'
                        }}
                    >
                        {isRegistering ? 'Kayıt Ol' : 'Giriş Yap'}
                    </button>
                </form>

                <p style={{ marginTop: '20px', fontSize: '14px', color: '#555' }}>
                    {isRegistering ? 'Zaten hesabın var mı?' : 'Henüz hesabın yok mu?'}{' '}
                    <button
                        type="button"
                        onClick={toggleMode}
                        style={{
                            background: 'none',
                            border: 'none',
                            color: '#1976d2',
                            fontWeight: 'bold',
                            cursor: 'pointer',
                            padding: 0,
                            fontSize: '14px'
                        }}
                    >
                        {isRegistering ? 'Giriş Yap' : 'Kayıt Ol'}
                    </button>
                </p>
            </div>
        </div>
    );
}

export default Login;