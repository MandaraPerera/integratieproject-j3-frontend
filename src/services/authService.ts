import axios from "axios";
import { keycloakConfig } from "./authConfig";

export interface AuthTokens {
    accessToken: string;
    refreshToken?: string;
    expiresIn: number;
}

export async function loginWithCredentials(username: string, password: string): Promise<AuthTokens> {
    const url = `${keycloakConfig.baseUrl}${keycloakConfig.tokenEndpoint}`;

    const params = new URLSearchParams();
    params.append("grant_type", "password");
    params.append("client_id", keycloakConfig.clientId);
    params.append("username", username);
    params.append("password", password);

    try {
        const response = await axios.post(url, params, {
            headers: { "Content-Type": "application/x-www-form-urlencoded" }
        });

        return {
            accessToken: response.data.access_token,
            refreshToken: response.data.refresh_token,
            expiresIn: response.data.expires_in
        };
    } catch (error: any) {
        if (error.response?.status === 401) {
            throw new Error("Ongeldige gebruikersnaam of wachtwoord");
        }
        throw new Error("Login mislukt. Probeer opnieuw.");
    }
}