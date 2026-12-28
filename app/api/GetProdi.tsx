import ApiLocal from "./ApiLocal";

// Mengambil data prodi dari API lokal (api_prodi)
export const GetProdi = async () => {
    try {
        const response = await ApiLocal.get('/prodi');
        return response;
    } catch (error) {
        console.log("Error GetProdi:", error);
        throw error;
    }
};
