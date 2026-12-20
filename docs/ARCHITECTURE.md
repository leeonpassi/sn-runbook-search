# Architecture decision record · Firmware-aware field evidence

**Question.** Can a technician retrieve an instruction that matches both the device and the fault without seeing restricted or retired material?

```mermaid
flowchart LR
    P[Publisher] --> V[Validate revision and instruction lines]
    V --> DB[(Article text, offsets and vectors)]
    Q[Technician question] --> G[Audience, firmware, expiry and fault code]
    DB --> G
    G --> B[Scoped FTS5 BM25]
    G --> D[Vector similarity]
    B --> F[Rank fusion]
    D --> F
    F --> R[Optional cross-encoder]
    R --> C[Recheck revision, expiry and quote]
    C --> A[Cited extracts or abstention]
```

## Publication contract

A source ID uniquely identifies one version-specific article. Use different IDs for concurrently supported firmware. PUT /article requires increasing revisions. Each nonblank line is one self-contained instruction, limited to 600 characters and 64 lines per article. Keep the fault code on each relevant line. Supply plain text. Publishing a higher unpublished revision removes text and embeddings while retaining the revision watermark. A stale import cannot resurrect that source. Persisted vectors and source text change in one transaction.

## Retrieval and grounding

The field role sees field content. Engineering sees both audiences. Exact firmware and expiry filters run before ranking. Every explicit E-number must occur in the same passage. The sparse index is rebuilt over this scoped set to prevent hidden records affecting document frequency. This favors isolation over throughput. It cannot mirror arbitrary ServiceNow user criteria. Use a trusted upstream ACL check and separate stores per trust domain.

BM25 and vector search each nominate up to 20 passages. The default vector is a four-feature binary concept representation. Learned mode uses normalized 384-dimensional MiniLM vectors. The similarity cutoff is 0.35. Each ranking contributes 0.5 divided by (60 plus one-based rank). Sort by fused score and similarity, optionally rerank eight candidates using a cross-encoder and return up to two. The reported RRF score is pre-rerank and is not a confidence probability.

Answers concatenate exact quotes. Citation offsets use Python Unicode character indices with an exclusive end. SHA-256 covers the full UTF-8 article. The final transaction checks revision, expiry and quote again. Changed evidence yields 409. Empty sets abstain. Quotes establish provenance, not relevance or procedural safety. Generic words and contradictory instructions can still mislead.

## Measured behavior and limits

[Baseline](../baseline.txt) and [learned retrieval](../learned.txt) each scored 8/8 on the same five-source synthetic smoke set. The first baseline scored 7/8 because a common word matched an unrelated question. A stop-word adjustment corrected it. These are development cases, not held-out accuracy. Build an independently labeled evaluation with incompatible versions, revocations, ambiguous questions, conflicting procedures and misspellings. Track wrong-version rate, top-k recall, abstention precision and p95 latency separately.

Runtime cost grows with every visible passage and vector dimension. Before scaling, move vectors to a filtered index such as Qdrant, retain equivalent access filtering for lexical results and test recall against this exact scan. Rebuild a separate corpus for model changes, compare answers, then switch traffic atomically. Mixed model identifiers return 503.
