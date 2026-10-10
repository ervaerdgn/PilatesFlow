import React, { useState } from 'react';
import femaleImage from '../assets/kadın.jpg';
import maleImage from '../assets/erkek.jpg';


function BodyMap({ gender, onPartClick }) {
    const currentImage = gender === 'Kadın' ? femaleImage : maleImage;
    const [exercises, setExercises] = useState([]);
    const boxStyle = {
        position: 'absolute',
        cursor: 'pointer',
        backgroundColor: 'transparent',
        borderRadius: '10px',
        border: '1px solid rgba(255,255,255,0.3)'
    };
// Fonksiyon kısmı (setExercises buraya geldi)
    const fetchExercises = async () => {
        try {
            const response = await fetch('http://localhost:8080/api/exercises/filter', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    gender: "Kadın",
                    bodyPart: "Sırt"
                }),
            });
            const data = await response.json();
            console.log("Backend'den Gelen Hareketler:", data);
            setExercises(data);

        } catch (error) {
            console.error("Veri çekilirken hata oluştu:", error);
        }
    };
    return (

        <div style={{
            position: 'relative', width: '600px', maxWidth: '100%', margin: '0 auto',
            border: '1px solid #eee', borderRadius: '15px', backgroundColor: 'transparent', padding: '20px'
        }}>

            <img src={currentImage} alt="Anatomi Haritası" style={{ width: '100%', height: 'auto', display: 'block' }} />
            <div onClick={() => onPartClick('Baş')} style={{...boxStyle, top: '4%', left: '24%', width: '7%', height: '11%', borderRadius: '50%'}} />

            <div onClick={() => onPartClick('Göğüs')} style={{...boxStyle, top: '16%', left: '20%', width: '14%', height: '12%', backgroundColor: 'transparent'}} />
            <div onClick={() => onPartClick('Karın')} style={{...boxStyle, top: '28%', left: '21%', width: '12%', height: '16%', backgroundColor: 'transparent'}} />

            <div onClick={() => onPartClick('Sağ Üst Kol')} style={{...boxStyle, top: '18%', left: '13%', width: '9%', height: '15%', transform: 'rotate(10deg)'}} />
            <div onClick={() => onPartClick('Sağ Alt Kol')} style={{...boxStyle, top: '33%', left: '9%', width: '9%', height: '15%', transform: 'rotate(15deg)'}} />
            <div onClick={() => onPartClick('Sol Üst Kol')} style={{...boxStyle, top: '18%', left: '35%', width: '5%', height: '15%', transform: 'rotate(-10deg)'}} />
            <div onClick={() => onPartClick('Sol Alt Kol')} style={{...boxStyle, top: '33%', left: '38%', width: '5%', height: '15%', transform: 'rotate(-15deg)'}} />

            <div onClick={() => onPartClick('Sağ Üst Bacak')} style={{...boxStyle, top: '48%', left: '21%', width: '6%', height: '20%'}} />
            <div onClick={() => onPartClick('Sağ Alt Bacak')} style={{...boxStyle, top: '68%', left: '20%', width: '6%', height: '25%'}} />
            <div onClick={() => onPartClick('Sol Üst Bacak')} style={{...boxStyle, top: '48%', left: '28%', width: '6%', height: '20%'}} />
            <div onClick={() => onPartClick('Sol Alt Bacak')} style={{...boxStyle, top: '68%', left: '28%', width: '6%', height: '25%'}} />

            <div onClick={() => onPartClick('Sırt')} style={{...boxStyle, top: '16%', left: '66%', width: '14%', height: '28%', backgroundColor: 'transparent'}} />

            <div onClick={() => onPartClick('Sol Üst Kol')} style={{...boxStyle, top: '18%', left: '59%', width: '8%', height: '15%', transform: 'rotate(10deg)'}} />
            <div onClick={() => onPartClick('Sol Alt Kol')} style={{...boxStyle, top: '33%', left: '55%', width: '8%', height: '15%', transform: 'rotate(15deg)'}} />

            <div onClick={() => onPartClick('Sağ Üst Kol')} style={{...boxStyle, top: '18%', left: '81%', width: '5%', height: '15%', transform: 'rotate(-10deg)'}} />
            <div onClick={() => onPartClick('Sağ Alt Kol')} style={{...boxStyle, top: '33%', left: '85%', width: '5%', height: '15%', transform: 'rotate(-15deg)'}} />

            <div onClick={() => onPartClick('Sol Üst Bacak')} style={{...boxStyle, top: '48%', left: '66%', width: '6%', height: '20%'}} />
            <div onClick={() => onPartClick('Sol Alt Bacak')} style={{...boxStyle, top: '68%', left: '65%', width: '6%', height: '25%'}} />
            <div onClick={() => onPartClick('Sağ Üst Bacak')} style={{...boxStyle, top: '48%', left: '73%', width: '6%', height: '20%'}} />
            <div onClick={() => onPartClick('Sağ Alt Bacak')} style={{...boxStyle, top: '68%', left: '74%', width: '6%', height: '25%'}} />
            <button onClick={fetchExercises} style={{ marginTop: '20px', padding: '10px 20px' }}>
                Hareketleri Getir
            </button>

            {exercises.length > 0 && (
                <div style={{ marginTop: '20px', textAlign: 'left' }}>
                    <h3>Önerilen Hareketler:</h3>
                    <ul>
                        {exercises.map((ex, index) => (
                            <li key={index} style={{ marginBottom: '10px' }}>
                                <strong>{ex.name}</strong>: {ex.description}
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
}

export default BodyMap;