import { api } from "../../api";

export const handlePostImage = async (image) => {
    try {
        const formData = new FormData();
        formData.append("file", image);

        const response = await api.post("image/upload-image", formData, {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        });

        console.log("Imagem enviada:", response.data.imageUrl);
        return{
            status: true,
            data: response.data.imageUrl
        };
    } catch (error) {
        console.error("Erro ao enviar imagem:", error);
        throw error;
    }
};
