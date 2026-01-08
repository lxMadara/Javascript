// TODO: Définissez les types suivants avec des annotations explicites

// 1. Type pour la clé API (string)
// Votre code ici

// 2. Type pour le nom du modèle avec inférence
// Initialisez une variable avec "gemini-2.5-flash-lite"
// Votre code ici

// 3. Types spéciaux
// - Un type pour un timestamp (number)
// - Un type pour un flag de debug (boolean)
// - Un type any pour des métadonnées génériques
// - Un type unknown pour des réponses brutes
// Votre code ici

// 4. Export des types

export type ApiKey = string;

export const modelName: "gemini-2.5-flash-lite" = "gemini-2.5-flash-lite";
export type Timestamp = number;
export type DebugFlag = boolean;    
export type Metadata = any;
export type RawResponse = unknown;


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

export enum MessageRole {
    USER = "USER",
    MODEL = "MODEL",
    SYSTEM = "SYSTEM"
}
export enum TemperatureLevel {
    LOW = 0.2,
    MEDIUM = 0.7,
    HIGH = 1.0
}

export type Message = {
    role: MessageRole;
    content: string;
    timestamp: number;
};
export type MessageHistory = Message[];

export type GenerationConfig = {
    temperature: number;
    maxOutputTokens: number;
    topK?: number;
    topP?: number;
};
export type ResponseMetadata = {
    model: string;
    tokensUsed: number;
    finishReason?: string; 
    
};

// TODO: Créez une interface pour les options de requête
// Propriétés :
// - prompt: string
// - config: GenerationConfig (optionnel)
// - history: MessageHistory (optionnel)
// Votre code ici

// TODO: Créez une interface pour une réponse réussie
// Propriétés :
// - success: true (literal type)
// - data: string
// - metadata: ResponseMetadata
// Votre code ici

// TODO: Créez une interface pour une réponse échouée
// Propriétés :
// - success: false (literal type)
// - error: string
// - code: number
// Votre code ici

// TODO: Créez un type union pour ApiResponse
// Peut être soit SuccessResponse soit ErrorResponse
// Votre code ici

// TODO: Créez une interface pour les statistiques
// Propriétés :
// - totalRequests: number
// - successfulRequests: number
// - failedRequests: number
// - averageResponseTime: number
// Votre code ici

// TODO: Créez une fonction de casting pour vérifier si une réponse est un succès
// Fonction : isSuccessResponse(response: ApiResponse): response is SuccessResponse
// Votre code ici

export interface RequestOptions {
    prompt: string;
    config?: GenerationConfig;
    history?: MessageHistory;
}
export interface SuccessResponse {
    success: true;
    data: string;
    metadata: ResponseMetadata;
}
export interface ErrorResponse {
    success: false;
    error: string;  
    code: number;
}

export type ApiResponse = SuccessResponse | ErrorResponse;  
export interface Statistics {
    totalRequests: number;
    successfulRequests: number;
    failedRequests: number;
    averageResponseTime: number;

}

export function isSuccessResponse(response: ApiResponse): response is SuccessResponse {
    return response.success === true;
}   

// TODO: Créez un type Partial pour une configuration optionnelle
// Nom : PartialConfig
// Basé sur GenerationConfig mais toutes les propriétés optionnelles
// Votre code ici

// TODO: Créez un type Required pour forcer toutes les propriétés
// Nom : RequiredConfig
// Basé sur GenerationConfig mais toutes les propriétés obligatoires
// Votre code ici

// TODO: Créez un type Readonly pour une configuration immutable
// Nom : ImmutableConfig
// Basé sur GenerationConfig
// Votre code ici

// TODO: Créez un type Pick pour ne garder que certaines propriétés
// Nom : MinimalMessage
// Basé sur Message mais seulement role et content
// Votre code ici

// TODO: Créez un type Omit pour exclure certaines propriétés
// Nom : MessageWithoutTimestamp
// Basé sur Message mais sans timestamp
// Votre code ici

// TODO: Créez un type Record pour un dictionnaire de modèles
// Nom : ModelRegistry
// Clés : string, Valeurs : { name: string, description: string }
// Votre code ici

export type PartialConfig = Partial<GenerationConfig>;
export type RequiredConfig = Required<GenerationConfig>;
export type ImmutableConfig = Readonly<GenerationConfig>;
export type MinimalMessage = Pick<Message, 'role' | 'content'>;     
export type MessageWithoutTimestamp = Omit<Message, 'timestamp'>;
export type ModelRegistry = Record<string, { name: string; description: string }>;  


