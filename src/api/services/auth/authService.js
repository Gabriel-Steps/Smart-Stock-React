import { api } from "../../api"

export const handleLoginUser = async (user) => {
    try {
        const response = await api.post("auth/login", user);

        if (response.data.status) {
            localStorage.setItem("user", JSON.stringify(response.data.data));
        }

        return {
            status: response.data.status,
            data: response.data.data,
            message: response.data.message
        };
    }
    catch (e) {
        console.error("Error: ", e);
        const apiResponse = e.response?.data;

        return {
            status: false,
            message: apiResponse?.message || "Erro inesperado",
            data: null
        };
    }
}


export const handleRegisterUser = async (user) => {
    try {
        const response = await api.post("auth/register", user);

        if (response.data.status) {
            localStorage.setItem("user", JSON.stringify(response.data.data));
        }
        return {
            status: response.data.status
        };
    } catch (error) {
        console.error("Erro no registro:", error);
        return {
            status: false
        };
    }
};
