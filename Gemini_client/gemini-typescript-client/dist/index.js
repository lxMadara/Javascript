"use strict";
// TODO: Importez GeminiClient et les types nécessaires
Object.defineProperty(exports, "__esModule", { value: true });
// TODO: Créez une fonction principale async
// 1. Initialisez le client avec votre clé API
// const apiKey = "VOTRE_CLE_API"; // À remplacer
// 2. Créez une instance de GeminiClient avec le modèle "gemini-2.5-flash-lite"
// 3. Testez plusieurs requêtes avec différentes configurations
// 4. Affichez les statistiques
// 5. Gérez les erreurs
// TODO: Appelez la fonction main
// Votre code ici
require("dotenv/config");
const GeminiClient_1 = require("./models/GeminiClient");
async function main() {
    const apiKey = process.env.GEMINI_API_KEY || "";
    const client = new GeminiClient_1.GeminiClient(apiKey, "gemini-2.5-flash-lite", true);
    try {
        const response1 = await client.ask({
            prompt: "Bonjour, comment ça va?",
            config: {
                temperature: 0.5,
                maxOutputTokens: 150
            }
        });
        console.log("Réponse 1:", response1);
        const response2 = await client.ask({
            prompt: "Peux-tu me raconter une blague?",
            config: {
                temperature: 0.9,
                maxOutputTokens: 100
            }
        });
        console.log("Réponse 2:", response2);
    }
    catch (error) {
        console.error("Erreur lors de la requête:", error);
    }
    const stats = client.getStats();
    console.log("Statistiques du client:", stats);
}
main();
