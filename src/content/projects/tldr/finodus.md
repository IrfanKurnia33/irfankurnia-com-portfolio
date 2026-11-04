---
readingTime: 60 sec
toc:
  the-problem: Problem
  what-i-designed-and-built: My contribution
  evidence-and-next-steps: Evidence and next steps
---

> **Independent four-day concept.** Working front-end prototype; synthetic records, simulated AI/integrations/identities, and no completed user validation or measured business impact.

<aside class="case-glossary" aria-label="Finance decoded">
  <p class="eyebrow">Finance, decoded</p>
  <dl>
    <div><dt>Ledger / books</dt><dd>Company accounting records.</dd></div>
    <div><dt>Reconciliation</dt><dd>Explaining bank/book differences.</dd></div>
    <div><dt>Outstanding check</dt><dd>A recorded payment awaiting bank clearance.</dd></div>
    <div><dt>Sign-off</dt><dd>Independent review approval.</dd></div>
  </dl>
</aside>

## The problem

Two legitimate $4,800 payments; one bank withdrawal without a reference. Secondary research informed this scenario; user need and role assumptions remain unvalidated.

<figure>
  <img src="/projects/finodus/03b-investigation-overview.png" alt="Scripted investigation: two payment candidates beside a synthetic bank image identifying check 1042." loading="lazy" />
  <figcaption>Evidence comparison and the next decision stay together.</figcaption>
</figure>

## What I designed and built

**Key decision:** a low transaction amount cannot override conflicting evidence. Watch investigates; a person explicitly confirms changes.

```mermaid
flowchart LR
    A["Inspect source"] --> B["Confirm supported match"]
    B --> C["Document outstanding check"]
    C --> D["Independent review"]
```

I owned the workflow and permission rules. Figma supported branding and early dashboard exploration; Codex supported a React/TypeScript implementation with browser-local state, corrections, and review snapshots.

<figure>
  <img src="/projects/finodus/05a-balance-bridge.png" alt="Synthetic balance bridge: USD 124,800 less the USD 4,800 outstanding check equals USD 120,000 in the books, with no book adjustment." loading="lazy" />
  <figcaption>Recording a match, explaining timing, and signing off are separate decisions.</figcaption>
</figure>

## Evidence and next steps

**No time saving measured.** The five-hour figure is illustrative arithmetic: `100 × (8 − 5 minutes) ÷ 60`. Every input is assumed; it predicts neither likely savings nor close duration.

**Next:** recent-close interviews; six formative sessions testing Watch comprehension, evidence use, review, and recovery; then an operational pilot for productivity. Misunderstanding Watch's authority triggers revision and retesting.
