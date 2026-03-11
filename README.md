# clude-cloud

Cloud providers for [Clude](https://clude.io) — Supabase storage + Voyage AI embeddings.

## Install

```bash
npm install clude-cloud
```

## Usage

```typescript
import { SupabaseProvider, VoyageEmbeddings } from 'clude-cloud';

const storage = new SupabaseProvider({
  supabaseUrl: process.env.SUPABASE_URL,
  supabaseKey: process.env.SUPABASE_SERVICE_KEY,
  ownerWallet: 'my-agent-id',
});

const embeddings = new VoyageEmbeddings({
  apiKey: process.env.VOYAGE_API_KEY,
  model: 'voyage-3-large',
});
```

## Providers

### SupabaseProvider
Implements `StorageProvider` from `clude-brain`. Stores memories in Supabase with pgvector for similarity search.

### VoyageEmbeddings
Implements `EmbeddingProvider` from `clude-brain`. Uses Voyage AI's embedding models (1024 dimensions).

### VeniceLLM
Optional LLM provider using Venice AI for private inference.

## Part of the Clude ecosystem

- [`clude-brain`](https://www.npmjs.com/package/clude-brain) — Core memory engine
- `clude-cloud` — This package. Supabase + Voyage providers.
- [`clude-local`](https://www.npmjs.com/package/clude-local) — SQLite + local embeddings
- [`clude`](https://pypi.org/project/clude/) — Python SDK

## License

MIT — [Pixl64 LLP](https://clude.io)
