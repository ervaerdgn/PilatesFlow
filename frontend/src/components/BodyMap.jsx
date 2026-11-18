import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import kadinImg from '../assets/kadın.jpg';
import erkekImg from '../assets/erkek.jpg';

function BodyMap() {
    const location = useLocation();
    const isNewUser = location.state?.isNewUser;
    const [gender, setGender] = useState(null);
    const [selectedPart, setSelectedPart] = useState(null);
    const [exercises, setExercises] = useState([]);

    if (!gender) {
        return (
            <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: '100vh',
                fontFamily: 'sans-serif',
                textAlign: 'center'
            }}>
                <div style={{
                    padding: '40px',
                    borderRadius: '16px',
                    boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                    backgroundColor: '#fff'
                }}>
                    {isNewUser && (
                        <h2 style={{ color: '#2e7d32', marginBottom: '12px' }}>
                            ✅ Başarıyla kaydınız oluşmuştur!
                        </h2>
                    )}
                    <p style={{ fontSize: '20px', fontWeight: 'bold', color: '#444', marginBottom: '28px' }}>
                        Lütfen cinsiyetinizi seçiniz:
                    </p>

                    <div style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
                        <button
                            onClick={() => setGender('kadin')}
                            style={{
                                padding: '14px 36px',
                                fontSize: '16px',
                                fontWeight: 'bold',
                                borderRadius: '10px',
                                border: 'none',
                                backgroundColor: '#ec407a',
                                color: '#fff',
                                cursor: 'pointer'
                            }}
                        >
                            Kadın
                        </button>

                        <button
                            onClick={() => setGender('erkek')}
                            style={{
                                padding: '14px 36px',
                                fontSize: '16px',
                                fontWeight: 'bold',
                                borderRadius: '10px',
                                border: 'none',
                                backgroundColor: '#42a5f5',
                                color: '#fff',
                                cursor: 'pointer'
                            }}
                        >
                            Erkek
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div style={{ textAlign: 'center', padding: '20px', fontFamily: 'sans-serif' }}>
            <div style={{ marginBottom: '15px' }}>
                <button
                    onClick={() => setGender(null)}
                    style={{
                        padding: '8px 16px',
                        borderRadius: '8px',
                        border: '1px solid #ccc',
                        backgroundColor: '#f5f5f5',
                        cursor: 'pointer'
                    }}
                >
                    ← Cinsiyet Değiştir
                </button>
            </div>

            <div style={{ position: 'relative', display: 'inline-block' }}>
                <img
                    src={gender === 'kadin' ? kadinImg : erkekImg}
                    alt={gender === 'kadin' ? 'Kadın Vücudu' : 'Erkek Vücudu'}
                    style={{ maxHeight: '550px', width: 'auto' }}
                />

            </div>
        </div>
    );
}

export default BodyMap;