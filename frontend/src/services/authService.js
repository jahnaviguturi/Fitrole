import api from "./api";

export const loginUser = async(email, password) => {
    const response = await api.post("/auth/login", { email, password });

    const { token, tokenType, expiresIn } = response.data;

    localStorage.setItem("token", token);
    localStorage.setItem("tokenType", tokenType);
    localStorage.setItem("expiresIn", expiresIn);

    return response.data;
}