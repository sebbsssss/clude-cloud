/**
 * SupabaseProvider — implements @clude/brain StorageProvider for Supabase + pgvector.
 *
 * Maps to the existing cludebot `memories` table schema:
 *   - id (BIGSERIAL) as string
 *   - hash_id as portable ID
 *   - embedding vector(1024)
 *   - memory_links table for graph
 *   - entity_* tables for entity graph
 *   - match_memories / match_memory_fragments RPCs for vector search
 */
import { SupabaseClient } from '@supabase/supabase-js';
type MemoryType = 'episodic' | 'semantic' | 'procedural' | 'self_model';
interface Memory {
    id: string;
    uuid?: string;
    memory_type: MemoryType;
    content: string;
    summary: string;
    tags: string[];
    concepts: string[];
    emotional_valence: number;
    importance: number;
    access_count: number;
    source: string;
    source_id?: string;
    related_user?: string;
    related_entity?: string;
    metadata: Record<string, unknown>;
    created_at: string;
    last_accessed: string;
    decay_factor: number;
    owner_wallet?: string;
    compacted?: boolean;
    compacted_into?: string;
    solana_signature?: string;
    _score?: number;
    _vector_sim?: number;
}
interface Scope {
    user_id?: string;
    agent_id?: string;
    session_id?: string;
    run_id?: string;
    owner_wallet?: string;
}
interface MemoryLink {
    source_id: string;
    target_id: string;
    link_type: string;
    strength: number;
}
interface Entity {
    id: string;
    entity_type: string;
    name: string;
    normalized_name: string;
    aliases: string[];
    description?: string;
    metadata: Record<string, unknown>;
    mention_count: number;
    first_seen: string;
    last_seen: string;
}
interface EntityMention {
    entity_id: string;
    memory_id: string;
    context: string;
    salience: number;
}
interface EntityRelation {
    source_entity_id: string;
    target_entity_id: string;
    relation_type: string;
    strength: number;
    evidence_memory_ids: string[];
}
interface StorageProvider {
    name: string;
    insert(memory: Omit<Memory, '_score' | '_vector_sim'>): Promise<Memory>;
    getById(id: string, scope?: Scope): Promise<Memory | null>;
    getByIds(ids: string[], scope?: Scope): Promise<Memory[]>;
    update(id: string, patch: Partial<Memory>, scope?: Scope): Promise<void>;
    delete(id: string, scope?: Scope): Promise<boolean>;
    clear(scope?: Scope): Promise<void>;
    queryByImportance(opts: {
        limit: number;
        min_decay?: number;
        types?: MemoryType[];
        tags?: string[];
        related_user?: string;
        related_entity?: string;
        scope?: Scope;
    }): Promise<Memory[]>;
    queryByText(opts: {
        keywords: string[];
        limit: number;
        min_decay?: number;
        types?: MemoryType[];
        scope?: Scope;
    }): Promise<Memory[]>;
    queryBySource(opts: {
        source: string;
        limit?: number;
        min_decay?: number;
        types?: MemoryType[];
        scope?: Scope;
    }): Promise<Memory[]>;
    vectorSearch(opts: {
        embedding: number[];
        threshold: number;
        limit: number;
        types?: MemoryType[];
        scope?: Scope;
    }): Promise<Array<{
        id: string;
        similarity: number;
    }>>;
    fragmentSearch?(opts: {
        embedding: number[];
        threshold: number;
        limit: number;
        scope?: Scope;
    }): Promise<Array<{
        memory_id: string;
        similarity: number;
    }>>;
    storeEmbedding(memory_id: string, embedding: number[]): Promise<void>;
    batchTrackAccess(ids: string[]): Promise<void>;
    batchDecay(opts: {
        type: MemoryType;
        rate: number;
        min_decay: number;
    }): Promise<number>;
    boostImportance(id: string, amount: number, max: number): Promise<void>;
    upsertLink(link: MemoryLink): Promise<void>;
    getLinkedMemories(seed_ids: string[], min_strength: number, limit: number, scope?: Scope): Promise<Array<{
        memory_id: string;
        link_type: string;
        strength: number;
    }>>;
    boostLinkStrength(ids: string[], amount: number): Promise<number>;
    entities?: EntityStorageProvider;
    count(scope?: Scope): Promise<number>;
}
interface EntityStorageProvider {
    findOrCreate(name: string, type: string, opts?: {
        aliases?: string[];
        description?: string;
    }): Promise<Entity>;
    createMention(mention: EntityMention): Promise<void>;
    createRelation(relation: Omit<EntityRelation, 'evidence_memory_ids'> & {
        evidence_memory_id?: string;
    }): Promise<void>;
    getMemoriesByEntity(entity_id: string, opts?: {
        limit?: number;
        types?: MemoryType[];
    }): Promise<Memory[]>;
    findSimilarEntities(embedding: number[], opts?: {
        limit?: number;
        types?: string[];
    }): Promise<Entity[]>;
    getCooccurrences(entity_id: string, opts?: {
        min_count?: number;
        limit?: number;
    }): Promise<Array<{
        related_entity_id: string;
        count: number;
    }>>;
}
export interface SupabaseProviderConfig {
    url: string;
    serviceKey: string;
    /** Pre-configured client (overrides url/serviceKey). */
    client?: SupabaseClient;
}
export declare class SupabaseProvider implements StorageProvider {
    readonly name = "supabase";
    private db;
    entities?: EntityStorageProvider;
    constructor(config: SupabaseProviderConfig);
    insert(memory: Omit<Memory, '_score' | '_vector_sim'>): Promise<Memory>;
    getById(id: string, scope?: Scope): Promise<Memory | null>;
    getByIds(ids: string[], scope?: Scope): Promise<Memory[]>;
    update(id: string, patch: Partial<Memory>, scope?: Scope): Promise<void>;
    delete(id: string, scope?: Scope): Promise<boolean>;
    clear(scope?: Scope): Promise<void>;
    queryByImportance(opts: {
        limit: number;
        min_decay?: number;
        types?: MemoryType[];
        tags?: string[];
        related_user?: string;
        related_entity?: string;
        scope?: Scope;
    }): Promise<Memory[]>;
    queryByText(opts: {
        keywords: string[];
        limit: number;
        min_decay?: number;
        types?: MemoryType[];
        scope?: Scope;
    }): Promise<Memory[]>;
    queryBySource(opts: {
        source: string;
        limit?: number;
        min_decay?: number;
        types?: MemoryType[];
        scope?: Scope;
    }): Promise<Memory[]>;
    vectorSearch(opts: {
        embedding: number[];
        threshold: number;
        limit: number;
        types?: MemoryType[];
        scope?: Scope;
    }): Promise<Array<{
        id: string;
        similarity: number;
    }>>;
    fragmentSearch(opts: {
        embedding: number[];
        threshold: number;
        limit: number;
        scope?: Scope;
    }): Promise<Array<{
        memory_id: string;
        similarity: number;
    }>>;
    storeEmbedding(memory_id: string, embedding: number[]): Promise<void>;
    batchTrackAccess(ids: string[]): Promise<void>;
    batchDecay(opts: {
        type: MemoryType;
        rate: number;
        min_decay: number;
    }): Promise<number>;
    boostImportance(id: string, amount: number, max: number): Promise<void>;
    upsertLink(link: MemoryLink): Promise<void>;
    getLinkedMemories(seed_ids: string[], min_strength: number, limit: number, scope?: Scope): Promise<Array<{
        memory_id: string;
        link_type: string;
        strength: number;
    }>>;
    boostLinkStrength(ids: string[], amount: number): Promise<number>;
    count(scope?: Scope): Promise<number>;
}
export {};
