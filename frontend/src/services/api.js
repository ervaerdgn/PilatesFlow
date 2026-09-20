
const BASE_URL = 'http://localhost:8080/api';

export const sendSelectedPart = async (gender, partName) => {
    try {
        console.log(`📦  Cinsiyet = ${gender}, Bölge = ${partName}`);
        const response = await fetch(`${BASE_URL}/exercises`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                gender: gender,
                bodyPart: partName
            })
        });
        if (!response.ok) {
            throw new Error(`Sunucu Hatası: ${response.status}`);
        }
        const data = await response.json();
        return data;

    } catch (error) {
        console.error("🚨 Bağlantı hatası (Spring Boot açık mı?):", error);
        return null;
    }
};