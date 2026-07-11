import { expect } from "@playwright/test";

export class LearningInstanceAPI {

    constructor(request) {
        this.request = request;
    }

    // ---------------- Authentication ----------------

    async login(baseURL, email, password) {

        const response = await this.request.post(
            `${baseURL}/v2/authentication/token`,
            {
                data: {
                    username: email,
                    password: password
                }
            }
        );

        expect(response.status()).toBe(200);

        const body = await response.json();

        expect(body).toHaveProperty("token");

        return body.token;
    }

    // ---------------- Name Availability ----------------

    async checkAvailability(baseURL, token, name) {

        const response = await this.request.get(
            `${baseURL}/cognitive/v3/learninginstances/checkavailability/${name}`,
            {
                headers: {
                    "x-authorization": token
                }
            }
        );

        expect(response.status()).toBe(200);

        const body = await response.json();

        expect(body.available).toBe(true);

    }

    // ---------------- Create Instance ----------------

    async createLearningInstance(baseURL, token, payload) {

        const response = await this.request.post(
            `${baseURL}/cognitive/v3/learninginstances`,
            {
                headers: {
                    "x-authorization": token
                },
                data: payload
            }
        );

        expect(response.status()).toBe(200);

        const body = await response.json();

        expect(body.id).toBeTruthy();

        expect(body.name).toBe(payload.name);

        expect(body.status).toBe("PRIVATE");

        return body;

    }

}