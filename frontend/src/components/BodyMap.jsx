import React, { useState, useEffect } from 'react';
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
        exerciseTitle:
            'Bu egzersiz, bel ve boyun gerginliğini azaltır, omurga baskısını ve disk kaynaklı ağrıyı hafifletir.',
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
        exerciseTitle: 'Pilates Triceps',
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

    const [currentUser, setCurrentUser] = useState(JSON.parse(localStorage.getItem('user')));
    const userId = currentUser?.id || currentUser?.ID || currentUser?.userId;

    const [gender, setGender] = useState(null);
    const [activeTab, setActiveTab] = useState('bodymap');
    const [selectedPart, setSelectedPart] = useState(null);
    const [showExercise, setShowExercise] = useState(false);

    // Silme onay penceresi için ortak state: { type: 'measurement' | 'history', id: number }
    const [deleteTarget, setDeleteTarget] = useState(null);

    const [historyList, setHistoryList] = useState([]);
    const [measurements, setMeasurements] = useState([]);
    const [newMeasure, setNewMeasure] = useState({
        measurementDate: '',
        weight: '',
        chest: '',
        waist: '',
        hip: '',
        rightArm: '',
        leftArm: '',
        rightLeg: '',
        leftLeg: '',
    });

    // Ayarlar sekmesi state'leri
    const [settingsForm, setSettingsForm] = useState({
        firstName: currentUser?.firstName || '',
        lastName: currentUser?.lastName || '',
        password: '',
        recoveryPhone: currentUser?.recoveryPhone || '',
    });
    const [settingsMsg, setSettingsMsg] = useState('');

    // Ölçümleri ve rahatsızlık geçmişini PostgreSQL'den çek
    useEffect(() => {
        if (userId) {
            fetch(`https://pilatesflow-api.onrender.com/api/measurements/user/${userId}`)
                .then((res) => res.json())
                .then((data) => {
                    if (Array.isArray(data)) setMeasurements(data);
                })
                .catch((err) => console.error('Ölçümler alınamadı:', err));

            fetch(`https://pilatesflow-api.onrender.com/api/health-conditions/user/${userId}`)
                .then((res) => res.json())
                .then((data) => {
                    if (Array.isArray(data)) setHistoryList(data);
                })
                .catch((err) => console.error('Geçmiş alınamadı:', err));
        }
    }, [userId]);

    // Egzersiz göster ve geçmişe kaydet
    const handleShowExercise = async () => {
        setShowExercise(true);
        if (!userId || !selectedPart) return;

        const today = new Date().toLocaleDateString('tr-TR');
        const payload = {
            user: { id: userId },
            recordDate: today,
            bodyPart: exerciseData[selectedPart].name,
            exerciseTitle: exerciseData[selectedPart].exerciseTitle,
        };

        try {
            const response = await fetch('https://pilatesflow-api.onrender.com/api/health-conditions', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            });
            if (response.ok) {
                const saved = await response.json();
                setHistoryList((prev) => [saved, ...prev]);
            }
        } catch (error) {
            console.error('Geçmiş kaydedilemedi:', error);
        }
    };


    const handleAddMeasurement = async (e) => {
        e.preventDefault();
        if (!userId) {
            alert('Kullanıcı bilgisi bulunamadı. Lütfen çıkış yapıp tekrar giriş yapın.');
            return;
        }

        const payload = {
            user: { id: userId },
            measurementDate: newMeasure.measurementDate,
            weight: parseFloat(newMeasure.weight) || 0,
            chest: parseFloat(newMeasure.chest) || 0,
            waist: parseFloat(newMeasure.waist) || 0,
            hip: parseFloat(newMeasure.hip) || 0,
            rightArm: parseFloat(newMeasure.rightArm) || 0,
            leftArm: parseFloat(newMeasure.leftArm) || 0,
            rightLeg: parseFloat(newMeasure.rightLeg) || 0,
            leftLeg: parseFloat(newMeasure.leftLeg) || 0,
        };

        try {
            const response = await fetch('https://pilatesflow-api.onrender.com/api/measurements', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            });

            if (response.ok) {
                const saved = await response.json();
                setMeasurements((prev) => [saved, ...prev]);
                setNewMeasure({
                    measurementDate: '',
                    weight: '',
                    chest: '',
                    waist: '',
                    hip: '',
                    rightArm: '',
                    leftArm: '',
                    rightLeg: '',
                    leftLeg: '',
                });
            } else {
                const errText = await response.text();
                alert('Kayıt hatası: ' + errText);
            }
        } catch (error) {
            alert('Sunucuya bağlanılamadı. Backend çalışıyor mu?');
        }
    };


    const handleConfirmDelete = async () => {
        if (!deleteTarget) return;

        if (deleteTarget.type === 'account') {
            try {
                const response = await fetch(`https://pilatesflow-api.onrender.com/api/users/${userId}`, {
                    method: 'DELETE',
                });
                if (response.ok) {
                    localStorage.removeItem('user');
                    setDeleteTarget(null);
                    navigate('/');
                } else {
                    alert('Hesap silinemedi.');
                }
            } catch (error) {
                alert('Sunucuya bağlanılamadı.');
            }
            return;
        }

        const url =
            deleteTarget.type === 'measurement'
                ? `https://pilatesflow-api.onrender.com/api/measurements/${deleteTarget.id}`
                : `https://pilatesflow-api.onrender.com/api/health-conditions/${deleteTarget.id}`;

        try {
            const response = await fetch(url, { method: 'DELETE' });
            if (response.ok) {
                if (deleteTarget.type === 'measurement') {
                    setMeasurements((prev) => prev.filter((m) => m.id !== deleteTarget.id));
                } else {
                    setHistoryList((prev) => prev.filter((item) => item.id !== deleteTarget.id));
                }
                setDeleteTarget(null);
            } else {
                alert('Silme işlemi başarısız oldu.');
            }
        } catch (error) {
            alert('Sunucuya bağlanılamadı.');
        }
    };
    const handleUpdateSettings = async (e) => {
        e.preventDefault();
        setSettingsMsg('');
        try {
            const response = await fetch(`https://pilatesflow-api.onrender.com/api/users/${userId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(settingsForm),
            });

            if (response.ok) {
                const updated = await response.json();
                localStorage.setItem('user', JSON.stringify(updated));
                setCurrentUser(updated);
                setSettingsForm((prev) => ({ ...prev, password: '' }));
                setSettingsMsg('✅ Bilgileriniz başarıyla güncellendi!');
            } else {
                setSettingsMsg('❌ Güncelleme sırasında bir hata oluştu.');
            }
        } catch (error) {
            setSettingsMsg('❌ Sunucuya bağlanılamadı.');
        }
    };

    // CİNSİYET SEÇİM EKRANI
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
            {/* SOL MENÜ */}
            <div style={{ width: '240px', backgroundColor: '#fff', padding: '24px 16px', boxShadow: '2px 0 10px rgba(0,0,0,0.06)', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <h3 style={{ margin: '0 0 8px 0', color: '#333' }}>
                    Merhaba, {currentUser?.firstName || 'Kullanıcı'} 👋
                </h3>
                <hr style={{ width: '100%', border: 'none', borderTop: '1px solid #eee', marginBottom: '8px' }} />

                <button onClick={() => setActiveTab('settings')} style={{ padding: '12px', textAlign: 'left', borderRadius: '8px', border: 'none', cursor: 'pointer', fontWeight: 'bold', backgroundColor: activeTab === 'settings' ? '#4caf50' : '#f0f0f0', color: activeTab === 'settings' ? '#fff' : '#333' }}>
                    ⚙️ Ayarlar
                </button>

                <button onClick={() => setActiveTab('bodymap')} style={{ padding: '12px', textAlign: 'left', borderRadius: '8px', border: 'none', cursor: 'pointer', fontWeight: 'bold', backgroundColor: activeTab === 'bodymap' ? '#4caf50' : '#f0f0f0', color: activeTab === 'bodymap' ? '#fff' : '#333' }}>
                    🧍 Vücut Haritası
                </button>

                <button onClick={() => setActiveTab('measurements')} style={{ padding: '12px', textAlign: 'left', borderRadius: '8px', border: 'none', cursor: 'pointer', fontWeight: 'bold', backgroundColor: activeTab === 'measurements' ? '#4caf50' : '#f0f0f0', color: activeTab === 'measurements' ? '#fff' : '#333' }}>
                    📏 Ölçümlerimi Gör
                </button>

                <button onClick={() => setActiveTab('history')} style={{ padding: '12px', textAlign: 'left', borderRadius: '8px', border: 'none', cursor: 'pointer', fontWeight: 'bold', backgroundColor: activeTab === 'history' ? '#4caf50' : '#f0f0f0', color: activeTab === 'history' ? '#fff' : '#333' }}>
                    📅 Rahatsızlık Geçmişim
                </button>

                <button onClick={() => setGender(null)} style={{ padding: '12px', textAlign: 'left', borderRadius: '8px', border: '1px solid #ccc', cursor: 'pointer', backgroundColor: '#fff', color: '#333', marginTop: 'auto' }}>
                    🔄 Cinsiyet Değiştir
                </button>

                <button onClick={() => { if (window.confirm('Çıkış yapmak istediğinize emin misiniz?')) { localStorage.removeItem('user'); navigate('/'); } }} style={{ padding: '12px', textAlign: 'left', borderRadius: '8px', border: 'none', cursor: 'pointer', backgroundColor: '#ffebee', color: '#c62828', fontWeight: 'bold' }}>
                    🚪 Çıkış Yap
                </button>
            </div>


            <div style={{ flex: 1, padding: '30px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                {/* SEKME 1: VÜCUT HARİTASI */}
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
                                            Örnek hareketi göster
                                        </button>

                                        {showExercise && (
                                            <div style={{ borderTop: '1px solid #eee', paddingTop: '16px' }}>
                                                <h4 style={{ color: '#2e7d32', margin: '0 0 10px 0' }}>
                                                    {exerciseData[selectedPart].exerciseTitle}
                                                </h4>
                                                {exerciseData[selectedPart].image && (
                                                    <img src={exerciseData[selectedPart].image} alt="Egzersiz" style={{ width: '100%', borderRadius: '10px', marginBottom: '12px' }} />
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
                )}

                {/* SEKME 2: ÖLÇÜMLERİMİ GÖR */}
                {activeTab === 'measurements' && (
                    <div style={{ width: '100%', maxWidth: '1000px', backgroundColor: '#fff', padding: '28px', borderRadius: '16px', boxShadow: '0 4px 15px rgba(0,0,0,0.08)', overflowX: 'auto' }}>
                        <h2 style={{ marginTop: 0, color: '#333' }}>📏 Ölçüm Takip Tablom</h2>

                        <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '24px', fontSize: '14px' }}>
                            <thead>
                            <tr style={{ backgroundColor: '#f5f5f5', textAlign: 'left' }}>
                                <th style={{ padding: '10px', borderBottom: '2px solid #ddd' }}>Tarih</th>
                                <th style={{ padding: '10px', borderBottom: '2px solid #ddd' }}>Kilo (kg)</th>
                                <th style={{ padding: '10px', borderBottom: '2px solid #ddd' }}>Göğüs (cm)</th>
                                <th style={{ padding: '10px', borderBottom: '2px solid #ddd' }}>Karın (cm)</th>
                                <th style={{ padding: '10px', borderBottom: '2px solid #ddd' }}>Kalça (cm)</th>
                                <th style={{ padding: '10px', borderBottom: '2px solid #ddd' }}>Sağ Kol</th>
                                <th style={{ padding: '10px', borderBottom: '2px solid #ddd' }}>Sol Kol</th>
                                <th style={{ padding: '10px', borderBottom: '2px solid #ddd' }}>Sağ Bacak</th>
                                <th style={{ padding: '10px', borderBottom: '2px solid #ddd' }}>Sol Bacak</th>
                                <th style={{ padding: '10px', borderBottom: '2px solid #ddd' }}>İşlem</th>
                            </tr>
                            </thead>
                            <tbody>
                            {measurements.length === 0 ? (
                                <tr>
                                    <td colSpan="10" style={{ padding: '16px', textAlign: 'center', color: '#888' }}>
                                        Henüz ölçüm kaydınız bulunmuyor. Aşağıdan ilk ölçümünüzü ekleyebilirsiniz.
                                    </td>
                                </tr>
                            ) : (
                                measurements.map((m, i) => (
                                    <tr key={m.id || i}>
                                        <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>{m.measurementDate}</td>
                                        <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>{m.weight}</td>
                                        <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>{m.chest}</td>
                                        <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>{m.waist}</td>
                                        <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>{m.hip}</td>
                                        <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>{m.rightArm}</td>
                                        <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>{m.leftArm}</td>
                                        <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>{m.rightLeg}</td>
                                        <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>{m.leftLeg}</td>
                                        <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>
                                            <button
                                                onClick={() => setDeleteTarget({ type: 'measurement', id: m.id })}
                                                style={{
                                                    padding: '6px 12px',
                                                    borderRadius: '6px',
                                                    border: 'none',
                                                    backgroundColor: '#e53935',
                                                    color: '#fff',
                                                    fontWeight: 'bold',
                                                    cursor: 'pointer',
                                                }}
                                            >
                                                Sil
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                            </tbody>
                        </table>

                        <h4>Yeni Ölçüm Ekle</h4>
                        <form onSubmit={handleAddMeasurement} style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                            <input type="date" value={newMeasure.measurementDate} onChange={(e) => setNewMeasure({ ...newMeasure, measurementDate: e.target.value })} required style={{ padding: '10px', borderRadius: '8px', border: '1px solid #ccc' }} />
                            <input type="number" step="0.1" placeholder="Kilo (kg)" value={newMeasure.weight} onChange={(e) => setNewMeasure({ ...newMeasure, weight: e.target.value })} required style={{ padding: '10px', borderRadius: '8px', border: '1px solid #ccc', width: '110px' }} />
                            <input type="number" step="0.1" placeholder="Göğüs (cm)" value={newMeasure.chest} onChange={(e) => setNewMeasure({ ...newMeasure, chest: e.target.value })} style={{ padding: '10px', borderRadius: '8px', border: '1px solid #ccc', width: '110px' }} />
                            <input type="number" step="0.1" placeholder="Karın (cm)" value={newMeasure.waist} onChange={(e) => setNewMeasure({ ...newMeasure, waist: e.target.value })} style={{ padding: '10px', borderRadius: '8px', border: '1px solid #ccc', width: '110px' }} />
                            <input type="number" step="0.1" placeholder="Kalça (cm)" value={newMeasure.hip} onChange={(e) => setNewMeasure({ ...newMeasure, hip: e.target.value })} style={{ padding: '10px', borderRadius: '8px', border: '1px solid #ccc', width: '110px' }} />
                            <input type="number" step="0.1" placeholder="Sağ Kol (cm)" value={newMeasure.rightArm} onChange={(e) => setNewMeasure({ ...newMeasure, rightArm: e.target.value })} style={{ padding: '10px', borderRadius: '8px', border: '1px solid #ccc', width: '115px' }} />
                            <input type="number" step="0.1" placeholder="Sol Kol (cm)" value={newMeasure.leftArm} onChange={(e) => setNewMeasure({ ...newMeasure, leftArm: e.target.value })} style={{ padding: '10px', borderRadius: '8px', border: '1px solid #ccc', width: '115px' }} />
                            <input type="number" step="0.1" placeholder="Sağ Bacak" value={newMeasure.rightLeg} onChange={(e) => setNewMeasure({ ...newMeasure, rightLeg: e.target.value })} style={{ padding: '10px', borderRadius: '8px', border: '1px solid #ccc', width: '115px' }} />
                            <input type="number" step="0.1" placeholder="Sol Bacak" value={newMeasure.leftLeg} onChange={(e) => setNewMeasure({ ...newMeasure, leftLeg: e.target.value })} style={{ padding: '10px', borderRadius: '8px', border: '1px solid #ccc', width: '115px' }} />
                            <button type="submit" style={{ padding: '10px 24px', borderRadius: '8px', border: 'none', backgroundColor: '#4caf50', color: '#fff', fontWeight: 'bold', cursor: 'pointer' }}>
                                Kaydet
                            </button>
                        </form>
                    </div>
                )}

                {/* SEKME 3: RAHATSIZLIK GEÇMİŞİM */}
                {activeTab === 'history' && (
                    <div style={{ width: '100%', maxWidth: '850px', backgroundColor: '#fff', padding: '28px', borderRadius: '16px', boxShadow: '0 4px 15px rgba(0,0,0,0.08)' }}>
                        <h2 style={{ marginTop: 0, color: '#333' }}>📅 Rahatsızlık ve Egzersiz Geçmişim</h2>
                        {historyList.length === 0 ? (
                            <p style={{ color: '#888' }}>Henüz bir bölge seçip egzersiz önerisi almadınız.</p>
                        ) : (
                            <ul style={{ listStyle: 'none', padding: 0 }}>
                                {historyList.map((item, index) => (
                                    <li
                                        key={item.id || index}
                                        style={{
                                            padding: '14px',
                                            borderBottom: '1px solid #eee',
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            alignItems: 'center',
                                            gap: '16px',
                                        }}
                                    >
                                        <span style={{ flex: 1, textAlign: 'left' }}>
                                            <strong>{item.recordDate}</strong> tarihinde <strong>{item.bodyPart}</strong> bölgenizi seçtiniz.
                                        </span>
                                        <span style={{ flex: 1, color: '#2e7d32', fontWeight: 'bold', textAlign: 'left' }}>
                                            {item.exerciseTitle}
                                        </span>
                                        <button
                                            onClick={() => setDeleteTarget({ type: 'history', id: item.id })}
                                            style={{
                                                padding: '6px 12px',
                                                borderRadius: '6px',
                                                border: 'none',
                                                backgroundColor: '#e53935',
                                                color: '#fff',
                                                fontWeight: 'bold',
                                                cursor: 'pointer',
                                            }}
                                        >
                                            Sil
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                )}

                {activeTab === 'settings' && (
                    <div style={{ width: '100%', maxWidth: '500px', backgroundColor: '#fff', padding: '28px', borderRadius: '16px', boxShadow: '0 4px 15px rgba(0,0,0,0.08)' }}>
                        <h2 style={{ marginTop: 0, color: '#333' }}>⚙️ Hesap Ayarları</h2>
                        <form onSubmit={handleUpdateSettings} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                            <div>
                                <label style={{ display: 'block', fontSize: '13px', color: '#555', marginBottom: '4px' }}>Adınız</label>
                                <input
                                    type="text"
                                    value={settingsForm.firstName}
                                    onChange={(e) => setSettingsForm({ ...settingsForm, firstName: e.target.value })}
                                    required
                                    style={{ width: '100%', boxSizing: 'border-box', padding: '10px', borderRadius: '8px', border: '1px solid #ccc' }}
                                />
                            </div>
                            <div>
                                <label style={{ display: 'block', fontSize: '13px', color: '#555', marginBottom: '4px' }}>Soyadınız</label>
                                <input
                                    type="text"
                                    value={settingsForm.lastName}
                                    onChange={(e) => setSettingsForm({ ...settingsForm, lastName: e.target.value })}
                                    required
                                    style={{ width: '100%', boxSizing: 'border-box', padding: '10px', borderRadius: '8px', border: '1px solid #ccc' }}
                                />
                            </div>
                            <div>
                                <label style={{ display: 'block', fontSize: '13px', color: '#555', marginBottom: '4px' }}>Kurtarma Telefon Numarası</label>
                                <input
                                    type="tel"
                                    placeholder="Örn: 0555..."
                                    value={settingsForm.recoveryPhone}
                                    onChange={(e) => setSettingsForm({ ...settingsForm, recoveryPhone: e.target.value })}
                                    style={{ width: '100%', boxSizing: 'border-box', padding: '10px', borderRadius: '8px', border: '1px solid #ccc' }}
                                />
                            </div>
                            <div>
                                <label style={{ display: 'block', fontSize: '13px', color: '#555', marginBottom: '4px' }}>Yeni Şifre (Değiştirmek istemiyorsanız boş bırakın)</label>
                                <input
                                    type="password"
                                    placeholder="Yeni şifre..."
                                    value={settingsForm.password}
                                    onChange={(e) => setSettingsForm({ ...settingsForm, password: e.target.value })}
                                    style={{ width: '100%', boxSizing: 'border-box', padding: '10px', borderRadius: '8px', border: '1px solid #ccc' }}
                                />
                            </div>

                            {settingsMsg && (
                                <p style={{ fontWeight: 'bold', fontSize: '14px', color: settingsMsg.includes('✅') ? '#2e7d32' : '#d32f2f', margin: '4px 0' }}>
                                    {settingsMsg}
                                </p>
                            )}

                            <button type="submit" style={{ padding: '12px', borderRadius: '8px', border: 'none', backgroundColor: '#4caf50', color: '#fff', fontWeight: 'bold', fontSize: '15px', cursor: 'pointer', marginTop: '6px' }}>
                                Değişiklikleri Kaydet
                            </button>
                        </form>
                        <hr style={{ border: 'none', borderTop: '1px solid #eee', margin: '24px 0' }} />

                        <button
                            type="button"
                            onClick={() => setDeleteTarget({ type: 'account', id: userId })}
                            style={{
                                width: '100%',
                                padding: '12px',
                                borderRadius: '8px',
                                border: '1px solid #ef9a9a',
                                backgroundColor: '#ffebee',
                                color: '#c62828',
                                fontWeight: 'bold',
                                fontSize: '14px',
                                cursor: 'pointer',
                            }}
                        >
                            🗑️ Kullanıcıyı Kalıcı Olarak Sil
                        </button>
                    </div>
                )}
            </div>


            {deleteTarget && (
                <div style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    width: '100vw',
                    height: '100vh',
                    backgroundColor: 'rgba(0,0,0,0.5)',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    zIndex: 1000,
                }}>
                    <div style={{
                        backgroundColor: '#fff',
                        padding: '28px',
                        borderRadius: '14px',
                        boxShadow: '0 6px 25px rgba(0,0,0,0.2)',
                        textAlign: 'center',
                        maxWidth: '380px',
                    }}>
                        <h3 style={{ marginTop: 0, color: '#333' }}>Emin misiniz?</h3>
                        <p style={{ color: '#555', marginBottom: '24px' }}>
                            {deleteTarget.type === 'account'
                                ? 'Hesabınızı ve tüm verilerinizi silmek istediğinize emin misiniz? Kalıcı olarak silinecektir.'
                                : 'Bu kaydı kalıcı olarak silmek istediğinize emin misiniz?'}
                        </p>
                        <div style={{ display: 'flex', justifyContent: 'center', gap: '16px' }}>
                            <button
                                onClick={handleConfirmDelete}
                                style={{
                                    padding: '10px 24px',
                                    borderRadius: '8px',
                                    border: 'none',
                                    backgroundColor: '#e53935',
                                    color: '#fff',
                                    fontWeight: 'bold',
                                    cursor: 'pointer',
                                }}
                            >
                                Evet
                            </button>
                            <button
                                onClick={() => setDeleteTarget(null)}
                                style={{
                                    padding: '10px 24px',
                                    borderRadius: '8px',
                                    border: '1px solid #ccc',
                                    backgroundColor: '#f5f5f5',
                                    color: '#333',
                                    fontWeight: 'bold',
                                    cursor: 'pointer',
                                }}
                            >
                                Hayır
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default BodyMap;