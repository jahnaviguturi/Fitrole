import api from "./api";

export const registerUser = async (fullName, email, password) => {
    const response = await api.post("/auth/register", {
        fullName,
        email,
        password
    });

    return response.data;
};