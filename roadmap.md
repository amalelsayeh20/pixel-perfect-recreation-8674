# Roadmap — context-aware support agent

- [ ] Enable Cloud, email/password sign-in, auth page, protected pages
- [ ] Schema: profiles, lines (per-user, demo-labelled), tickets, conversations, messages, knowledge docs + embeddings, diagnostic records, company config (RLS + grants)
- [ ] Server tools scoped to the signed-in user (profile, line, usage, subscription, diagnostics, complaints, tickets)
- [ ] Built-in AI agent with tool calling replacing Botpress chat (pending user answer)
- [ ] Knowledge base: ingestion, embeddings, semantic retrieval, source attribution (waiting on company documents)
- [ ] Escalation: rule-based priority, confirm-before-create ticket, idempotency, verified contact only (waiting on real support numbers)
- [ ] Conversation persistence across refresh
- [ ] My Line / My Requests read saved per-user data; Simulator isolated as demo
- [ ] Tests for rules (priority, ownership, no unverified contacts) + acceptance checks
- [ ] Final summary of changes, tables, tools, open items
