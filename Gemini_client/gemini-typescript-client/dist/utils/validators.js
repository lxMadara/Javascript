"use strict";
// TODO: Importez les types nécessaires depuis gemini.types.ts
Object.defineProperty(exports, "__esModule", { value: true });
exports.calculateElapsedTime = void 0;
exports.validateApiKey = validateApiKey;
exports.formatPrompt = formatPrompt;
exports.createDefaultConfig = createDefaultConfig;
exports.logMessages = logMessages;
exports.isMessage = isMessage;
exports.isErrorResponse = isErrorResponse;
exports.isMessageArray = isMessageArray;
exports.isUserMessage = isUserMessage;
exports.getProperty = getProperty;
exports.isStatKey = isStatKey;
exports.updateStat = updateStat;
// TODO: Créez une fonction qui valide une clé API
// Nom : validateApiKey
// Paramètres : apiKey: string
// Retour : boolean
// La clé doit commencer par "AI" et faire au moins 20 caractères
// Votre code ici
// TODO: Créez une fonction qui formate un prompt
// Nom : formatPrompt
// Paramètres : prompt: string, maxLength?: number (défaut 1000)
// Retour : string
// Coupe le prompt si trop long et ajoute "..."
// Votre code ici
// TODO: Créez une fonction avec paramètres par défaut
// Nom : createDefaultConfig
// Paramètres : temperature?: number, maxTokens?: number
// Retour : GenerationConfig
// Valeurs par défaut : temperature = 0.7, maxTokens = 2048
// Votre code ici
// TODO: Créez une fonction fléchée qui calcule le temps écoulé
// Nom : calculateElapsedTime
// Paramètres : startTime: number
// Retour : number (en millisecondes)
// Votre code ici
// TODO: Créez une fonction avec rest parameters
// Nom : logMessages
// Paramètres : prefix: string, ...messages: string[]
// Retour : void
// Affiche chaque message avec le préfixe
// Votre code ici
const gemini_types_1 = require("../types/gemini.types");
function validateApiKey(apiKey) {
    return apiKey.startsWith("AI") && apiKey.length >= 20;
}
function formatPrompt(prompt, maxLength = 1000) {
    if (prompt.length > maxLength) {
        return prompt.slice(0, maxLength) + "...";
    }
    return prompt;
}
function createDefaultConfig(temperature = 0.7, maxTokens = 2048) {
    return {
        temperature,
        maxOutputTokens: maxTokens,
    };
}
const calculateElapsedTime = (startTime) => {
    return Date.now() - startTime;
};
exports.calculateElapsedTime = calculateElapsedTime;
function logMessages(prefix, ...messages) {
    messages.forEach(message => {
        console.log(`${prefix}: ${message}`);
    });
}
// TODO: Créez un type guard pour vérifier si une valeur est un Message
// Nom : isMessage
// Paramètre : value: unknown
// Retour : value is Message
// Vérifie la présence de role, content et timestamp
// Votre code ici
// TODO: Créez un type guard pour vérifier si c'est une ErrorResponse
// Nom : isErrorResponse
// Paramètre : response: ApiResponse
// Retour : response is ErrorResponse
// Vérifie success === false
// Votre code ici
// TODO: Créez un type guard pour vérifier un tableau de messages
// Nom : isMessageArray
// Paramètre : value: unknown
// Retour : value is Message[]
// Vérifie que c'est un tableau et que chaque élément est un Message
// Votre code ici
// TODO: Créez un type guard pour différencier les types de MessageRole
// Nom : isUserMessage
// Paramètre : message: Message
// Retour : boolean
// Vérifie si role === MessageRole.USER
// Votre code ici
function isMessage(value) {
    if (typeof value !== 'object' || value === null) {
        return false;
    }
    const message = value;
    return (typeof message.role === 'string' &&
        typeof message.content === 'string' &&
        typeof message.timestamp === 'number');
}
function isErrorResponse(response) {
    return response.success === false;
}
function isMessageArray(value) {
    if (!Array.isArray(value)) {
        return false;
    }
    return value.every(isMessage);
}
function isUserMessage(message) {
    return message.role === gemini_types_1.MessageRole.USER;
}
// TODO: Créez une fonction générique qui récupère une propriété d'un objet
// Nom : getProperty
// Type générique : T, K extends keyof T
// Paramètres : obj: T, key: K
// Retour : T[K]
// Votre code ici
// TODO: Créez une fonction qui vérifie si une clé existe dans Statistics
// Nom : isStatKey
// Paramètre : key: string
// Retour : key is keyof Statistics
// Votre code ici
// TODO: Créez un type pour les clés d'un GenerationConfig
// Nom : ConfigKeys
// Utilise keyof
// Votre code ici
// TODO: Créez une fonction qui met à jour une propriété des statistiques
// Nom : updateStat
// Type générique : K extends keyof Statistics
// Paramètres : stats: Statistics, key: K, value: Statistics[K]
// Retour : Statistics
// Retourne un nouvel objet avec la propriété mise à jour
// Votre code ici
// TODO: Créez un type qui rend toutes les clés string de Message optionnelles
// Nom : PartialStringFields
// Utilise keyof et types conditionnels
// Votre code ici
function getProperty(obj, key) {
    return obj[key];
}
function isStatKey(key) {
    const statKeys = ['totalRequests', 'successfulRequests', 'failedRequests', 'averageResponseTime'];
    return statKeys.includes(key);
}
function updateStat(stats, key, value) {
    return {
        ...stats,
        [key]: value
    };
}
