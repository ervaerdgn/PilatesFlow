import { useState } from 'react'
import './App.css'
import BodyMap from './components/BodyMap'
import { sendSelectedPart } from './services/api';

function App() {
    const [gender, setGender] = useState(null);
    const [selectedPart, setSelectedPart] = useState('');

    if (!gender) {
        return (
            <div style={{ textAlign: 'center', marginTop: '100px', fontFamily: 'sans-serif' }}>
                <h1 style={{ color: '#2c3e50', fontSize: '2.5rem' }}>Pilates Flow 🧘‍♀️</h1>
                <h2 style={{ color: '#7f8c8d', fontWeight: 'normal' }}>Lütfen anatomi haritası için cinsiyet seçin</h2>

                <div style={{ display: 'flex', justifyContent: 'center', gap: '30px', marginTop: '50px' }}>
                    <button
                        onClick={() => setGender('Kadın')}
                        style={{ padding: '20px 60px', fontSize: '20px', cursor: 'pointer', backgroundColor: '#e6a15c', color: 'white', border: 'none', borderRadius: '50px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
                        👩 Kadın
                    </button>
                    <button
                        onClick={() => setGender('Erkek')}
                        style={{ padding: '20px 60px', fontSize: '20px', cursor: 'pointer', backgroundColor: '#7fb3d5', color: 'white', border: 'none', borderRadius: '50px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
                        👨 Erkek
                    </button>
                </div>
            </div>
        )
    }

    return (
        <div style={{ textAlign: 'center', fontFamily: 'sans-serif', marginTop: '30px' }}>
            <button
                onClick={() => {setGender(null); setSelectedPart('');}}
                style={{ padding: '8px 20px', cursor: 'pointer', backgroundColor: '#ecf0f1', border: 'none', borderRadius: '20px', marginBottom: '20px' }}>
                🔙 Seçim Ekranına Dön
            </button>

            <h2 style={{ color: '#34495e' }}>{gender === 'Kadın' ? 'Kadın' : 'Erkek'} Anatomisi</h2>
            <h3 style={{ color: '#d81b60', height: '30px' }}>
                {selectedPart ? `Hedef Bölge: ${selectedPart}` : 'Lütfen rahatsız hissettiğiniz bölgenizi seçin '}
            </h3>
            <BodyMap
                gender={gender}
                onPartClick={(part) => {
                    setSelectedPart(part);

                    sendSelectedPart(gender, part);
                }}
            />
        </div>
    )
}

export default App