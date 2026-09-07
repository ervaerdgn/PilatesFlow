
const BASE_URL = 'http://localhost:8080/api';

export const sendSelectedPart = async (partName) => {
    try {
        console.log(`🚀 Spring Boot'a bağlanacak kısım : ${partName}`);

        return true;
    } catch (error) {
        console.error("Bağlantı hatası:", error);
        return false;
    }
};