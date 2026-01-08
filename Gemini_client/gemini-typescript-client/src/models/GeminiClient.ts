// TODO: Importez les types et utilitaires nécessaires

// TODO: Créez une classe GeminiClient
// Propriétés privées :
// - apiKey: string
// - modelName: string
// - baseUrl: string (readonly)
// - stats: Statistics

// Propriété publique :
// - debug: boolean

// Constructeur :
// - Paramètres : apiKey: string, modelName?: string, debug?: boolean
// - Initialise toutes les propriétés
// - baseUrl = "https://generativelanguage.googleapis.com/v1beta"
// - Initialise stats à 0

// Méthodes à implémenter :

// 1. Méthode privée buildUrl
// Paramètres : endpoint: string
// Retour : string
// Construit l'URL complète avec la clé API

// 2. Méthode publique async ask
// Paramètres : options: RequestOptions
// Retour : Promise<ApiResponse>
// Envoie une requête à l'API Gemini
// Gère les erreurs et met à jour les statistiques

// 3. Méthode publique getStats
// Retour : Statistics
// Retourne une copie des statistiques

// 4. Méthode publique resetStats
// Retour : void
// Remet les statistiques à zéro

// 5. Getter modelInfo
// Retour : string
// Retourne "Model: {modelName}"

// Votre code ici
import { text } from 'node:stream/consumers';
import { GenerationConfig, MessageHistory, ResponseMetadata, Statistics} from '../types/gemini.types';
import { validateApiKey } from '../utils/validators';



export class GeminiClient {
    private apiKey: string;
    private modelName: string;
    private readonly baseUrl: string = "https://generativelanguage.googleapis.com/v1beta";
    private stats: Statistics = {
        totalRequests: 0,
        successfulRequests: 0,
        failedRequests: 0,
        averageResponseTime: 0
    };
    public debug: boolean;      
    constructor(apiKey: string, modelName: string = "gemini-1.5", debug: boolean = false) {
        if (!validateApiKey(apiKey)) {
            throw new Error("Invalid API Key");
        }   
        this.apiKey = apiKey;
        this.modelName = modelName;
        this.debug = debug;
    }       
    private buildUrl(endpoint: string): string {
        return `${this.baseUrl}/${endpoint}?key=${this.apiKey}`;
    }   
    public async ask(options: { prompt: string; config?: GenerationConfig; history?: MessageHistory; }): Promise<{ success: boolean; data?: string; error?: string; code?: number; metadata?: ResponseMetadata; }> {
        const url = this.buildUrl(`models/${this.modelName}:generateContent`);
        const payload: any = {  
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
                const errorData = await response.json() as { error: { message: string } };
                if (this.debug) {
                    console.error(`Error: ${errorData.error.message} (Code: ${response.status})`);
                }
                return { success: false, error: errorData.error.message, code: response.status };
            }       
            const data  = await response.json() as {candidates: any, usageMetadata: any, text: string};
            console.log(JSON.stringify(data, null, 2));
            this.stats.successfulRequests += 1; 
            this.stats. averageResponseTime += data.usageMetadata.totalTokens || 0;   
            if (this.debug) {
                console.log(`Response received in ${elapsedTime} ms`);
            }       
            return { success: true, data: data.candidates[0].content.parts[0].text, metadata: data.usageMetadata };
        } catch (error: any) {
            this.stats.failedRequests += 1;             
            if (this.debug) {
                console.error(`Exception: ${error.message}`);
            }           
            return { success: false, error: error.message, code: 500 };
        }       
    }       
    public getStats(): Statistics {
        return { ...this.stats };
    }   
    public resetStats(): void {
        this.stats = {
            totalRequests: 0,       
            successfulRequests: 0,  
            failedRequests: 0,      
            averageResponseTime: 0      
        };  
    }   
    public get modelInfo(): string {
        return `Model: ${this.modelName}`;
    }       
}
