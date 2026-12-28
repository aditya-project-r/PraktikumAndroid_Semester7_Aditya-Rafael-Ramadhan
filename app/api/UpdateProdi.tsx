import ApiLocal from "./ApiLocal";

interface UpdateProdiData {
    kode_prodi: string;
    nama_prodi: string;
}

export const UpdateProdi = async (id: number, data: UpdateProdiData) => {
    try {
        const response = await ApiLocal.put(`/prodi/${id}`, data);
        return response;
    } catch (error) {
        console.log("Error UpdateProdi:", error);
        throw error;
    }
};
