/**
 * VeniceLLM — implements @clude/brain LLMProvider using Venice AI (OpenAI-compatible).
 * Used for query expansion, importance scoring, and other lightweight LLM tasks.
 */
export interface VeniceConfig {
    apiKey: string;
    model?: string;
    baseUrl?: string;
}
interface LLMProvider {
    name: string;
    generate(opts: {
        system?: string;
        prompt: string;
        max_tokens?: number;
        temperature?: number;
    }): Promise<string>;
}
export declare class VeniceLLM implements LLMProvider {
    readonly name = "venice";
    private apiKey;
    private model;
    private baseUrl;
    constructor(config: VeniceConfig);
    generate(opts: {
        system?: string;
        prompt: string;
        max_tokens?: number;
        temperature?: number;
    }): Promise<string>;
}
export {};
