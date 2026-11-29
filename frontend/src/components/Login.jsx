import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Login() {
    const [mode, setMode] = useState('login'); // 'login' | 'register' | 'forgot'
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [password, setPassword] = useState('');
    const [recoveryPhone, setRecoveryPhone] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    const [successMessage, setSuccessMessage] = useState('');

    const [showUsers, setShowUsers] = useState(false);
    const [userNames, setUserNames] = useState([]);

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrorMessage('');
        setSuccessMessage('');

        if (mode === 'forgot') {
            try {
                const response = await fetch('https://pilatesflow-api.onrender.com://localhost:8080/api/users/reset-password', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ firstName, lastName, recoveryPhone, newPassword }),
                });

                const text = await response.text();
                if (response.ok) {
                    setSuccessMessage(text);
                    setNewPassword('');
                    setRecoveryPhone('');
                    setMode('login');
                } else {
                    setErrorMessage(text || 'Şifre sıfırlanamadı.');
                }
            } catch (error) {
                setErrorMessage('Sunucuya bağlanılamadı. Backend çalışıyor mu?');
            }
            return;
        }


        const isRegistering = mode === 'register';
        const endpoint = isRegistering
            ? 'https://pilatesflow-api.onrender.com/api/users/register'
            : 'https://pilatesflow-api.onrender.com/api/users/login';

        const payload = isRegistering
            ? { firstName, lastName, password, recoveryPhone }
            : { firstName, lastName, password };

        try {
            const response = await fetch(endpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            });

            if (response.ok) {
                const userData = await response.json();
                localStorage.setItem('user', JSON.stringify(userData));
                navigate('/dashboard', { state: { isNewUser: isRegistering } });
            } else {
                const errorText = await response.text();
                setErrorMessage(errorText || 'Bir hata oluştu. Lütfen tekrar deneyiniz.');
            }
        } catch (error) {
            setErrorMessage('Sunucuya bağlanılamadı. Backend çalışıyor mu?');
        }
    };

    const handleToggleUsers = async () => {
        if (!showUsers) {
            try {
                const response = await fetch('https://pilatesflow-api.onrender.com/api/users/names');
                if (response.ok) {
                    const data = await response.json();
                    setUserNames(data);
                }
            } catch (error) {
                console.error('Kullanıcılar alınamadı:', error);
            }
        }
        setShowUsers(!showUsers);
    };

    const switchMode = (newMode) => {
        setMode(newMode);
        setErrorMessage('');
        setSuccessMessage('');
    };

    return (
        <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            minHeight: '100vh',
            backgroundColor: '#f4f6f8',
            fontFamily: 'sans-serif',
            padding: '20px'
        }}>
            <div style={{
                width: '100%',
                maxWidth: '400px',
                padding: '32px',
                backgroundColor: '#fff',
                borderRadius: '16px',
                boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                textAlign: 'center'
            }}>
                <h2 style={{ marginBottom: '24px', color: '#333' }}>
                    {mode === 'register' && 'PilatesFlow Kayıt Ol'}
                    {mode === 'login' && 'PilatesFlow Giriş Yap'}
                    {mode === 'forgot' && 'Şifre Sıfırlama'}
                </h2>

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                    <input
                        type="text"
                        placeholder="Adınız"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        required
                        style={{ padding: '12px', borderRadius: '8px', border: '1px solid #ccc', fontSize: '15px' }}
                    />

                    <input
                        type="text"
                        placeholder="Soyadınız"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        required
                        style={{ padding: '12px', borderRadius: '8px', border: '1px solid #ccc', fontSize: '15px' }}
                    />

                    {mode !== 'forgot' && (
                        <input
                            type="password"
                            placeholder="Şifreniz"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            style={{ padding: '12px', borderRadius: '8px', border: '1px solid #ccc', fontSize: '15px' }}
                        />
                    )}

                    {mode === 'register' && (
                        <div style={{ textAlign: 'left' }}>
                            <input
                                type="tel"
                                placeholder="Kurtarma Telefon Numarası (Örn: 0555...)"
                                value={recoveryPhone}
                                onChange={(e) => setRecoveryPhone(e.target.value)}
                                required
                                style={{ width: '100%', boxSizing: 'border-box', padding: '12px', borderRadius: '8px', border: '1px solid #ccc', fontSize: '15px' }}
                            />
                            <small style={{ color: '#666', fontSize: '12px', display: 'block', marginTop: '4px' }}>
                                * Şifrenizi unutmanız durumunda kullanılacaktır, lütfen unutmayınız.
                            </small>
                        </div>
                    )}

                    {mode === 'forgot' && (
                        <>
                            <input
                                type="tel"
                                placeholder="Kurtarıcı Telefon Numaranız"
                                value={recoveryPhone}
                                onChange={(e) => setRecoveryPhone(e.target.value)}
                                required
                                style={{ padding: '12px', borderRadius: '8px', border: '1px solid #ccc', fontSize: '15px' }}
                            />
                            <input
                                type="password"
                                placeholder="Yeni Şifreniz"
                                value={newPassword}
                                onChange={(e) => setNewPassword(e.target.value)}
                                required
                                style={{ padding: '12px', borderRadius: '8px', border: '1px solid #ccc', fontSize: '15px' }}
                            />
                        </>
                    )}

                    {errorMessage && (
                        <div style={{ margin: '4px 0' }}>
                            <p style={{ color: '#d32f2f', fontSize: '14px', fontWeight: 'bold', margin: '0 0 6px 0' }}>
                                {errorMessage}
                            </p>
                            {mode === 'login' && errorMessage.includes('Şifreyi yanlış') && (
                                <button
                                    type="button"
                                    onClick={() => switchMode('forgot')}
                                    style={{
                                        background: 'none',
                                        border: 'none',
                                        color: '#1976d2',
                                        fontWeight: 'bold',
                                        cursor: 'pointer',
                                        fontSize: '13px',
                                        textDecoration: 'underline',
                                    }}
                                >
                                    Şifremi Unuttum
                                </button>
                            )}
                        </div>
                    )}

                    {successMessage && (
                        <p style={{ color: '#2e7d32', fontSize: '14px', fontWeight: 'bold', margin: '4px 0' }}>
                            {successMessage}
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
                        {mode === 'register' && 'Kayıt Ol'}
                        {mode === 'login' && 'Giriş Yap'}
                        {mode === 'forgot' && 'Yeni Şifreyi Kaydet'}
                    </button>
                </form>


                <div style={{ marginTop: '16px', fontSize: '14px', color: '#555', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {mode === 'login' && (
                        <p style={{ margin: 0 }}>
                            Henüz hesabın yok mu?{' '}
                            <button type="button" onClick={() => switchMode('register')} style={{ background: 'none', border: 'none', color: '#1976d2', fontWeight: 'bold', cursor: 'pointer', padding: 0, fontSize: '14px' }}>
                                Kayıt Ol
                            </button>
                        </p>
                    )}

                    {mode === 'register' && (
                        <p style={{ margin: 0 }}>
                            Zaten hesabın var mı?{' '}
                            <button type="button" onClick={() => switchMode('login')} style={{ background: 'none', border: 'none', color: '#1976d2', fontWeight: 'bold', cursor: 'pointer', padding: 0, fontSize: '14px' }}>
                                Giriş Yap
                            </button>
                        </p>
                    )}

                    {mode === 'forgot' && (
                        <button type="button" onClick={() => switchMode('login')} style={{ background: 'none', border: 'none', color: '#1976d2', fontWeight: 'bold', cursor: 'pointer', fontSize: '14px' }}>
                            ← Giriş Ekranına Dön
                        </button>
                    )}
                </div>

                <hr style={{ border: 'none', borderTop: '1px solid #eee', margin: '20px 0' }} />

                <button
                    type="button"
                    onClick={handleToggleUsers}
                    style={{
                        width: '100%',
                        padding: '10px',
                        borderRadius: '8px',
                        border: '1px solid #ddd',
                        backgroundColor: '#fafafa',
                        color: '#333',
                        fontSize: '14px',
                        fontWeight: 'bold',
                        cursor: 'pointer'
                    }}
                >
                    {showUsers ? '▲ Kayıtlı Kullanıcıları Gizle' : '👥 Kayıtlı Kullanıcılar'}
                </button>

                {showUsers && (
                    <div style={{
                        marginTop: '12px',
                        padding: '12px',
                        backgroundColor: '#f9f9f9',
                        borderRadius: '8px',
                        textAlign: 'left',
                        maxHeight: '160px',
                        overflowY: 'auto'
                    }}>
                        {userNames.length === 0 ? (
                            <p style={{ margin: 0, fontSize: '13px', color: '#888', textAlign: 'center' }}>
                                Henüz kayıtlı kullanıcı yok.
                            </p>
                        ) : (
                            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                                {userNames.map((name, index) => (
                                    <li key={index} style={{
                                        padding: '6px 8px',
                                        borderBottom: index !== userNames.length - 1 ? '1px solid #eee' : 'none',
                                        fontSize: '14px',
                                        color: '#333'
                                    }}>
                                        • {name}
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
export default Login;