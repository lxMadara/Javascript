
// TODO: Importez les types nécessaires depuis gemini.types.ts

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


import { GenerationConfig, Message, MessageRole, Statistics } from '../types/gemini.types';


export function validateApiKey(apiKey: string): boolean {
    return apiKey.startsWith("AI") && apiKey.length >= 20;
}
export function formatPrompt(prompt: string, maxLength: number = 1000): string {
    if (prompt.length > maxLength) {
        return prompt.slice(0, maxLength) + "...";
    }
    return prompt;
}

export function createDefaultConfig(temperature: number = 0.7, maxTokens: number = 2048): GenerationConfig {
    return {
        temperature,
        maxOutputTokens: maxTokens, 
    };
}   
export const calculateElapsedTime = (startTime: number): number => {
    return Date.now() - startTime;
}       
export function logMessages(prefix: string, ...messages: string[]): void {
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


export function isMessage(value: unknown): value is Message {
    if (typeof value !== 'object' || value === null) {
        return false;
    }
    const message = value as Message;
    return (
        typeof message.role === 'string' &&
        typeof message.content === 'string' &&
        typeof message.timestamp === 'number'
    );
}
export function isErrorResponse(response: { success: boolean; error?: string; code?: number; data?: string; metadata?: any; }): response is { success: false; error: string; code: number; } {
    return response.success === false;
}   
export function isMessageArray(value: unknown): value is Message[] {
    if (!Array.isArray(value)) {
        return false;
    }   
    return value.every(isMessage);
}
export function isUserMessage(message: Message): boolean {
    return message.role === MessageRole.USER;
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

export function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
    return obj[key];
}
export function isStatKey(key: string): key is keyof Statistics {
    const statKeys: (keyof Statistics)[] = ['totalRequests', 'successfulRequests', 'failedRequests', 'averageResponseTime'];
    return statKeys.includes(key as keyof Statistics);
}   
export type ConfigKeys = keyof GenerationConfig;

export function updateStat<K extends keyof Statistics>(stats: Statistics, key: K, value: Statistics[K]): Statistics {
    return {
        ...stats,
        [key]: value
    };
}
export type PartialStringFields = {
    [K in keyof Message]: Message[K] extends string ? string | undefined : Message[K];
};  







