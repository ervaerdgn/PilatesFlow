import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import kadinImg from '../assets/kadın.jpg';
import erkekImg from '../assets/erkek.jpg';
import boyunImg from '../assets/boyun.png';
import kolImg from '../assets/kol.jpg';
import sırtImg from '../assets/sırt.png';
import bacakImg from '../assets/bacak.png';

const exerciseData = {
    boyun: {
        name: 'Boyun',
        exerciseTitle: ' Bu egzersiz, bel ve boyun gerginliğini azaltır, omurga baskısını ve disk kaynaklı ağrıyı hafifletir.',
        description:
            'Dik oturun, omuzlarınızı geriye ve aşağıya bırakın. Çenenizi hafifçe geriye doğru çekip 5 saniye bekleyin ve gevşeyin. Boyun düzleşmesi ve masa başı ağrılarını hafifletmek için günde 10 tekrar yapabilirsiniz.',
        image: boyunImg,
    },
    sag_kol: {
        name: 'Sağ Kol',
        exerciseTitle: 'Pilates Triceps',
        description:
            'Ayakta dik durun, kollarınızı omuz hizasında yanlara açın. Avuç içleriniz yere baksın. Sağ kolunuzla önce öne doğru 10 küçük daire, ardından geriye doğru 10 küçük daire çizin. Omuz ve kol kaslarındaki gerginliği azaltır.',
        image: kolImg,
    },
    sol_kol: {
        name: 'Sol Kol',
        exerciseTitle: 'Pilates Triceps ',
        description:
            'Sol kolunuzu göğsünüzün üzerinden sağ tarafa doğru uzatın, sağ elinizle dirseğinizden hafifçe destekleyerek 20 saniye esnetin. Ardından yavaşça bırakın. 3 set tekrarlayın.',
        image: kolImg,
    },
    bel: {
        name: 'Bel / Sırt',
        exerciseTitle: 'Kedi-İnek Hareketi (Cat-Cow Stretch)',
        description:
            'Elleriniz omuz hizasında, dizleriniz kalça hizasında olacak şekilde dört ayak pozisyonuna gelin. Nefes alırken belinizi hafifçe çukurlaştırıp karşıya bakın, nefes verirken sırtınızı kambur yapıp başınızı içeri alın. 12 tekrar uygulayın.',
        image: sırtImg,
    },
    bacak: {
        name: 'Bacak',
        exerciseTitle: 'Yan Bacak Kaldırma (Side Leg Lifts)',
        description:
            'Matın üzerine yan uzanın, alttaki bacağınızı hafifçe bükün, üstteki bacağınızı düz uzatın. Nefes vererek üstteki bacağınızı yavaşça yukarı kaldırın ve kontrollü şekilde indirin. Her iki bacak için 15 tekrar yapın. Ya da örnek resimde gördüğünüz gibi ayakta bu hareketleri tekrarlayın.',
        image: bacakImg,
    },
};

function BodyMap() {
    const location = useLocation();
    const navigate = useNavigate();
    const isNewUser = location.state?.isNewUser;


    const currentUser = JSON.parse(localStorage.getItem('user'));

    const [gender, setGender] = useState(null);
    const [activeTab, setActiveTab] = useState('bodymap');
    const [selectedPart, setSelectedPart] = useState(null);
    const [showExercise, setShowExercise] = useState(false);


    const [historyList, setHistoryList] = useState([]);
    const [measurements, setMeasurements] = useState([]);
    const [newMeasure, setNewMeasure] = useState({ date: '', weight: '', waist: '', hip: '' });


    const handleShowExercise = () => {
        setShowExercise(true);
        const today = new Date().toLocaleDateString('tr-TR');
        setHistoryList((prev) => [
            { date: today, part: exerciseData[selectedPart].name, exercise: exerciseData[selectedPart].exerciseTitle },
            ...prev,
        ]);
    };


    const handleAddMeasurement = (e) => {
        e.preventDefault();
        if (!newMeasure.date || !newMeasure.weight) return;
        setMeasurements((prev) => [...prev, newMeasure]);
        setNewMeasure({ date: '', weight: '', waist: '', hip: '' });
    };


    if (!gender) {
        return (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', fontFamily: 'sans-serif', textAlign: 'center', backgroundColor: '#f4f6f8' }}>
                <div style={{ padding: '40px', borderRadius: '16px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', backgroundColor: '#fff' }}>
                    {isNewUser && (
                        <h2 style={{ color: '#2e7d32', marginBottom: '12px' }}>
                            ✅ Başarıyla kaydınız oluşmuştur!
                        </h2>
                    )}
                    <p style={{ fontSize: '20px', fontWeight: 'bold', color: '#444', marginBottom: '28px' }}>
                        Lütfen cinsiyetinizi seçiniz:
                    </p>
                    <div style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
                        <button onClick={() => setGender('kadin')} style={{ padding: '14px 36px', fontSize: '16px', fontWeight: 'bold', borderRadius: '10px', border: 'none', backgroundColor: '#ec407a', color: '#fff', cursor: 'pointer' }}>
                            Kadın
                        </button>
                        <button onClick={() => setGender('erkek')} style={{ padding: '14px 36px', fontSize: '16px', fontWeight: 'bold', borderRadius: '10px', border: 'none', backgroundColor: '#42a5f5', color: '#fff', cursor: 'pointer' }}>
                            Erkek
                        </button>
                    </div>
                </div>
            </div>
        );
    }


    const hotspotStyle = (part, top, left) => ({
        position: 'absolute',
        top,
        left,
        transform: 'translate(-50%, -50%)',
        padding: '6px 10px',
        fontSize: '12px',
        fontWeight: 'bold',
        borderRadius: '20px',
        border: '2px solid #fff',
        backgroundColor: selectedPart === part ? '#e53935' : 'rgba(25, 118, 210, 0.85)',
        color: '#fff',
        cursor: 'pointer',
        boxShadow: '0 2px 6px rgba(0,0,0,0.3)',
    });


    return (
        <div style={{ display: 'flex', minHeight: '100vh', fontFamily: 'sans-serif', backgroundColor: '#f4f6f8' }}>

            <div style={{ width: '240px', backgroundColor: '#fff', padding: '24px 16px', boxShadow: '2px 0 10px rgba(0,0,0,0.06)', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <h3 style={{ margin: '0 0 8px 0', color: '#333' }}>
                    Merhaba, {currentUser?.firstName || 'Kullanıcı'} 👋
                </h3>
                <hr style={{ width: '100%', border: 'none', borderTop: '1px solid #eee', marginBottom: '8px' }} />

                <button onClick={() => setActiveTab('bodymap')} style={{ padding: '12px', textAlign: 'left', borderRadius: '8px', border: 'none', cursor: 'pointer', fontWeight: 'bold', backgroundColor: activeTab === 'bodymap' ? '#4caf50' : '#f0f0f0', color: activeTab === 'bodymap' ? '#fff' : '#333' }}>
                    🧍 Vücut Haritası
                </button>

                <button onClick={() => setActiveTab('measurements')} style={{ padding: '12px', textAlign: 'left', borderRadius: '8px', border: 'none', cursor: 'pointer', fontWeight: 'bold', backgroundColor: activeTab === 'measurements' ? '#4caf50' : '#f0f0f0', color: activeTab === 'measurements' ? '#fff' : '#333' }}>
                    📏 Ölçümlerimi Gör
                </button>

                <button onClick={() => setActiveTab('history')} style={{ padding: '12px', textAlign: 'left', borderRadius: '8px', border: 'none', cursor: 'pointer', fontWeight: 'bold', backgroundColor: activeTab === 'history' ? '#4caf50' : '#f0f0f0', color: activeTab === 'history' ? '#fff' : '#333' }}>
                    📅 Rahatsızlık Geçmişim
                </button>

                <button onClick={() => setGender(null)} style={{ padding: '12px', textAlign: 'left', borderRadius: '8px', border: '1px solid #ccc', cursor: 'pointer', backgroundColor: '#fff', marginTop: 'auto' }}>
                    🔄 Cinsiyet Değiştir
                </button>

                <button onClick={() => { localStorage.removeItem('user'); navigate('/'); }} style={{ padding: '12px', textAlign: 'left', borderRadius: '8px', border: 'none', cursor: 'pointer', backgroundColor: '#ffebee', color: '#c62828', fontWeight: 'bold' }}>
                    🚪 Çıkış Yap
                </button>
            </div>


            <div style={{ flex: 1, padding: '30px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>


                {activeTab === 'bodymap' && (
                    <div style={{ width: '100%', maxWidth: '900px', textAlign: 'center' }}>
                        <h2 style={{ color: '#333', marginBottom: '20px' }}>
                            Lütfen rahatsız olduğunuz bölgeyi seçiniz
                        </h2>

                        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-start', gap: '40px', flexWrap: 'wrap' }}>

                            <div style={{ position: 'relative', display: 'inline-block', backgroundColor: '#fff', padding: '16px', borderRadius: '16px', boxShadow: '0 4px 15px rgba(0,0,0,0.08)' }}>
                                <img
                                    src={gender === 'kadin' ? kadinImg : erkekImg}
                                    alt="Vücut Haritası"
                                    style={{ height: '500px', width: 'auto', display: 'block' }}
                                />

                                <button style={hotspotStyle('boyun', '18%', '28%')} onClick={() => { setSelectedPart('boyun'); setShowExercise(false); }}>Boyun</button>
                                <button style={hotspotStyle('sag_kol', '35%', '12%')} onClick={() => { setSelectedPart('sag_kol'); setShowExercise(false); }}>Sağ Kol</button>
                                <button style={hotspotStyle('sol_kol', '35%', '44%')} onClick={() => { setSelectedPart('sol_kol'); setShowExercise(false); }}>Sol Kol</button>
                                <button style={hotspotStyle('bel', '45%', '72%')} onClick={() => { setSelectedPart('bel'); setShowExercise(false); }}>Bel / Sırt</button>
                                <button style={hotspotStyle('bacak', '72%', '28%')} onClick={() => { setSelectedPart('bacak'); setShowExercise(false); }}>Bacak</button>
                            </div>


                            <div style={{ flex: 1, minWidth: '300px', maxWidth: '400px', textAlign: 'left' }}>
                                {selectedPart ? (
                                    <div style={{ backgroundColor: '#fff', padding: '24px', borderRadius: '16px', boxShadow: '0 4px 15px rgba(0,0,0,0.08)' }}>
                                        <h3 style={{ marginTop: 0, color: '#1976d2' }}>
                                            Seçilen Bölge: {exerciseData[selectedPart].name}
                                        </h3>

                                        <button
                                            onClick={handleShowExercise}
                                            style={{
                                                width: '100%',
                                                padding: '14px',
                                                fontSize: '15px',
                                                fontWeight: 'bold',
                                                borderRadius: '10px',
                                                border: 'none',
                                                backgroundColor: '#4caf50',
                                                color: '#fff',
                                                cursor: 'pointer',
                                                marginBottom: '16px',
                                            }}
                                        >
                                            Bu rahatsızlığa iyi gelecek egzersizleri öner
                                        </button>
          {showExercise && (
                                            <div style={{ borderTop: '1px solid #eee', paddingTop: '16px' }}>
                                                <h4 style={{ color: '#2e7d32', margin: '0 0 10px 0' }}>
                                                    {exerciseData[selectedPart].exerciseTitle}
                                                </h4>
                                                {exerciseData[selectedPart].image ? (
                                                    <img src={exerciseData[selectedPart].image} alt="Egzersiz" style={{ width: '100%', borderRadius: '10px', marginBottom: '12px' }} />
                                                ) : (
                                                    <div style={{ padding: '20px', backgroundColor: '#f5f5f5', borderRadius: '10px', textAlign: 'center', color: '#888', marginBottom: '12px', fontSize: '13px' }}>
                                                        (Buraya bu hareketin fotoğrafını ekleyeceğiz)
                                                    </div>
                                                )}
                                                <p style={{ color: '#444', lineHeight: '1.6', fontSize: '15px' }}>
                                                    {exerciseData[selectedPart].description}
                                                </p>
                                            </div>
                                        )}
                                    </div>
                                ) : (
                                    <div style={{ backgroundColor: '#fff', padding: '24px', borderRadius: '16px', color: '#666', textAlign: 'center' }}>
                                        Vücut üzerindeki mavi noktalardan birine tıklayarak bölge seçebilirsiniz.
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                )
                }

                {activeTab === 'measurements' && (
                    <div style={{ width: '100%', maxWidth: '750px', backgroundColor: '#fff', padding: '28px', borderRadius: '16px', boxShadow: '0 4px 15px rgba(0,0,0,0.08)' }}>
                        <h2 style={{ marginTop: 0, color: '#333' }}>📏 Ölçüm Takip Tablom</h2>

                        <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '24px' }}>
                            <thead>
                            <tr style={{ backgroundColor: '#f5f5f5', textAlign: 'left' }}>
                                <th style={{ padding: '12px', borderBottom: '2px solid #ddd' }}>Tarih</th>
                                <th style={{ padding: '12px', borderBottom: '2px solid #ddd' }}>Kilo (kg)</th>
                                <th style={{ padding: '12px', borderBottom: '2px solid #ddd' }}>Bel (cm)</th>
                                <th style={{ padding: '12px', borderBottom: '2px solid #ddd' }}>Kalça (cm)</th>
                            </tr>
                            </thead>
                            <tbody>
                            {measurements.length === 0 ? (
                                <tr>
                                    <td colSpan="4" style={{ padding: '16px', textAlign: 'center', color: '#888' }}>
                                        Henüz ölçüm kaydınız bulunmuyor. Aşağıdan ilk ölçümünüzü ekleyebilirsiniz.
                                    </td>
                                </tr>
                            ) : (
                                measurements.map((m, i) => (
                                    <tr key={i}>
                                        <td style={{ padding: '12px', borderBottom: '1px solid #eee' }}>{m.date}</td>
                                        <td style={{ padding: '12px', borderBottom: '1px solid #eee' }}>{m.weight}</td>
                                        <td style={{ padding: '12px', borderBottom: '1px solid #eee' }}>{m.waist}</td>
                                        <td style={{ padding: '12px', borderBottom: '1px solid #eee' }}>{m.hip}</td>
                                    </tr>
                                ))
                            )}
                            </tbody>
                        </table>

                        <h4>Yeni Ölçüm Ekle</h4>
                        <form onSubmit={handleAddMeasurement} style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                            <input type="date" value={newMeasure.date} onChange={(e) => setNewMeasure({ ...newMeasure, date: e.target.value })} required style={{ padding: '10px', borderRadius: '8px', border: '1px solid #ccc' }} />
                            <input type="number" placeholder="Kilo (kg)" value={newMeasure.weight} onChange={(e) => setNewMeasure({ ...newMeasure, weight: e.target.value })} required style={{ padding: '10px', borderRadius: '8px', border: '1px solid #ccc', width: '110px' }} />
                            <input type="number" placeholder="Bel (cm)" value={newMeasure.waist} onChange={(e) => setNewMeasure({ ...newMeasure, waist: e.target.value })} style={{ padding: '10px', borderRadius: '8px', border: '1px solid #ccc', width: '110px' }} />
                            <input type="number" placeholder="Kalça (cm)" value={newMeasure.hip} onChange={(e) => setNewMeasure({ ...newMeasure, hip: e.target.value })} style={{ padding: '10px', borderRadius: '8px', border: '1px solid #ccc', width: '110px' }} />
                            <button type="submit" style={{ padding: '10px 20px', borderRadius: '8px', border: 'none', backgroundColor: '#4caf50', color: '#fff', fontWeight: 'bold', cursor: 'pointer' }}>
                                Kaydet
                            </button>
                        </form>
                    </div>
                )}


                {activeTab === 'history' && (
                    <div style={{ width: '100%', maxWidth: '750px', backgroundColor: '#fff', padding: '28px', borderRadius: '16px', boxShadow: '0 4px 15px rgba(0,0,0,0.08)' }}>
                        <h2 style={{ marginTop: 0, color: '#333' }}>📅 Rahatsızlık ve Egzersiz Geçmişim</h2>
                        {historyList.length === 0 ? (
                            <p style={{ color: '#888' }}>Henüz bir bölge seçip egzersiz önerisi almadınız.</p>
                        ) : (
                            <ul style={{ listStyle: 'none', padding: 0 }}>
                                {historyList.map((item, index) => (
                                    <li key={index} style={{ padding: '14px', borderBottom: '1px solid #eee', display: 'flex', justifyContent: 'space-between' }}>
                                        <span><strong>{item.date}</strong> tarihinde <strong>{item.part}</strong> bölgenizi seçtiniz.</span>
                                        <span style={{ color: '#2e7d32', fontWeight: 'bold' }}>{item.exercise}</span>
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

export default BodyMap;