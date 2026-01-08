"use strict";
// TODO: Importez les types et utilitaires nécessaires
Object.defineProperty(exports, "__esModule", { value: true });
exports.GeminiClient = void 0;
const validators_1 = require("../utils/validators");
class GeminiClient {
    constructor(apiKey, modelName = "gemini-1.5", debug = false) {
        this.baseUrl = "https://generativelanguage.googleapis.com/v1beta";
        this.stats = {
            totalRequests: 0,
            successfulRequests: 0,
            failedRequests: 0,
            averageResponseTime: 0
        };
        if (!(0, validators_1.validateApiKey)(apiKey)) {
            throw new Error("Invalid API Key");
        }
        this.apiKey = apiKey;
        this.modelName = modelName;
        this.debug = debug;
    }
    buildUrl(endpoint) {
        return `${this.baseUrl}/${endpoint}?key=${this.apiKey}`;
    }
    async ask(options) {
        const url = this.buildUrl(`models/${this.modelName}:generateContent`);
        const payload = {
            contents: [
                {
                    parts: [{ text: options.prompt }],
                },
            ],
            generationConfig: options.config || {
                temperature: 0.7,
                maxOutputTokens: 2048,
            },
        };
        const startTime = Date.now();
        this.stats.totalRequests += 1;
        try {
            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(payload)
            });
            const elapsedTime = Date.now() - startTime;
            if (!response.ok) {
                this.stats.failedRequests += 1;
                const errorData = await response.json();
                if (this.debug) {
                    console.error(`Error: ${errorData.error.message} (Code: ${response.status})`);
                }
                return { success: false, error: errorData.error.message, code: response.status };
            }
            const data = await response.json();
            console.log(JSON.stringify(data, null, 2));
            this.stats.successfulRequests += 1;
            this.stats.averageResponseTime += data.usageMetadata.totalTokens || 0;
            if (this.debug) {
                console.log(`Response received in ${elapsedTime} ms`);
            }
            return { success: true, data: data.candidates[0].content.parts[0].text, metadata: data.usageMetadata };
        }
        catch (error) {
            this.stats.failedRequests += 1;
            if (this.debug) {
                console.error(`Exception: ${error.message}`);
            }
            return { success: false, error: error.message, code: 500 };
        }
    }
    getStats() {
        return { ...this.stats };
    }
    resetStats() {
        this.stats = {
            totalRequests: 0,
            successfulRequests: 0,
            failedRequests: 0,
            averageResponseTime: 0
        };
    }
    get modelInfo() {
        return `Model: ${this.modelName}`;
    }
}
exports.GeminiClient = GeminiClient;
