import ApiLocal from "./ApiLocal";

export const DeleteProdi = async (id: number) => {
    try {
        const response = await ApiLocal.delete(`/prodi/${id}`);
        return response;
    } catch (error) {
        console.log("Error DeleteProdi:", error);
        throw error;
    }
};
