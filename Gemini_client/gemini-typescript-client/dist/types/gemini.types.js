"use strict";
// TODO: Définissez les types suivants avec des annotations explicites
Object.defineProperty(exports, "__esModule", { value: true });
exports.TemperatureLevel = exports.MessageRole = exports.modelName = void 0;
exports.isSuccessResponse = isSuccessResponse;
exports.modelName = "gemini-2.5-flash-lite";
// TODO: Créez un enum pour les rôles de messages
// Valeurs possibles : USER, MODEL, SYSTEM
// Votre code ici
// TODO: Créez un enum pour les niveaux de température
// LOW = 0.2, MEDIUM = 0.7, HIGH = 1.0
// Votre code ici
// TODO: Définissez un type pour un message
// Propriétés :
// - role: utiliser l'enum MessageRole
// - content: string
// - timestamp: number
// Votre code ici
// TODO: Définissez un type pour l'historique des messages
// C'est un tableau de Message
// Votre code ici
// TODO: Définissez un type pour la configuration de génération
// Propriétés :
// - temperature: number
// - maxOutputTokens: number
// - topK: number (optionnel)
// - topP: number (optionnel)
// Votre code ici
// TODO: Définissez un type pour les métadonnées de réponse
// Propriétés :
// - model: string
// - tokensUsed: number
// - finishReason: string (optionnel)
// Votre code ici
var MessageRole;
(function (MessageRole) {
    MessageRole["USER"] = "USER";
    MessageRole["MODEL"] = "MODEL";
    MessageRole["SYSTEM"] = "SYSTEM";
})(MessageRole || (exports.MessageRole = MessageRole = {}));
var TemperatureLevel;
(function (TemperatureLevel) {
    TemperatureLevel[TemperatureLevel["LOW"] = 0.2] = "LOW";
    TemperatureLevel[TemperatureLevel["MEDIUM"] = 0.7] = "MEDIUM";
    TemperatureLevel[TemperatureLevel["HIGH"] = 1] = "HIGH";
})(TemperatureLevel || (exports.TemperatureLevel = TemperatureLevel = {}));
function isSuccessResponse(response) {
    return response.success === true;
}
