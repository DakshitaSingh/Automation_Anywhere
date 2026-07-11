import { test, expect } from "@playwright/test";
import data from "../../fixtures/testData.json" assert { type: "json" };

import { LearningInstanceAPI } from "../../pages/LearningInstanceAPI.js";

test.describe("Learning Instance API", () => {

    test("Use Case 2 - Create Learning Instance", async ({ request }) => {

        const api = new LearningInstanceAPI(request);

        // Authentication

        const token = await api.login(
            data.api.baseURL,
            data.login.email,
            data.login.password
        );

        const learningInstanceName =
            `Invoice_${Date.now()}`;

        // Check Availability

        await api.checkAvailability(
            data.api.baseURL,
            token,
            learningInstanceName
        );

        // Create

        const payload = {

            name: learningInstanceName,

            description: "",

            domainId: data.api.domainId,

            locale: "en-US",

            fields: [],

            tables: [],

            rules: []

        };

        const response =
            await api.createLearningInstance(
                data.api.baseURL,
                token,
                payload
            );

        expect(response.name).toBe(learningInstanceName);

        expect(response.status).toBe("PRIVATE");

    });

});