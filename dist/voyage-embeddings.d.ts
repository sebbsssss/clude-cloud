/**
 * VoyageEmbeddings — implements @clude/brain EmbeddingProvider using Voyage AI API.
 * Default model: voyage-4-large (1024 dims).
 */
export interface VoyageConfig {
    apiKey: string;
    model?: string;
    queryModel?: string;
    dimensions?: number;
}
interface EmbeddingProvider {
    name: string;
    dimensions: number;
    embed(text: string): Promise<number[]>;
    embedBatch(texts: string[]): Promise<(number[] | null)[]>;
    embedQuery?(text: string): Promise<number[]>;
}
export declare class VoyageEmbeddings implements EmbeddingProvider {
    readonly name = "voyage";
    readonly dimensions: number;
    private apiKey;
    private model;
    private queryModel;
    constructor(config: VoyageConfig);
    embed(text: string): Promise<number[]>;
    embedBatch(texts: string[]): Promise<(number[] | null)[]>;
    embedQuery(text: string): Promise<number[]>;
    private callAPI;
}
export {};
