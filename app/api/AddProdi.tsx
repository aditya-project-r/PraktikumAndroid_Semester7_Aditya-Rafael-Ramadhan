import ApiLocal from "./ApiLocal";

interface AddProdiData {
    kode_prodi: string;
    nama_prodi: string;
}

export const AddProdi = async (data: AddProdiData) => {
    try {
        const response = await ApiLocal.post('/prodi', data);
        return response;
    } catch (error) {
        console.log("Error AddProdi:", error);
        throw error;
    }
};
