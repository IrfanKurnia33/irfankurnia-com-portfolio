---
title: Finodus
summary: An independent reconciliation prototype for verifying evidence, controlling agent permissions, and reviewing financial decisions.
tags: [Enterprise Fintech, Design Engineering, Front-End]
role: Solo product strategy, interaction and visual design, AI-assisted front-end prototyping
timeline: 4-day sprint
date: October 2026
tools: [Figma, Codex, React, TypeScript, Vite, BklitUI]
cover: /projects/finodus/project-cover.png
order: 2
placeholder: false
readingTime: 5 min
toc:
  what-is-this: Overview
  why-i-chose-this-problem: Problem and assumptions
  one-withdrawal-made-the-trust-problem-concrete: The trust problem
  turn-evidence-into-a-reviewable-decision: From evidence to decision
  validate-understanding-before-expanding-autonomy: My learnings
links:
  - type: prototype
    url: https://finodus-reconciliation.vercel.app/
  - type: repository
    url: https://github.com/IrfanKurnia33/finodus-reconciliation
---

## What is this?

A four-day independent interaction-design project, implemented with Codex. I designed how an accountant verifies evidence, controls changes, and submits work for independent review.

> **Evidence status:** working interaction prototype with synthetic records. Primary user research and business outcomes remain unvalidated. No time saving or reduction in month-end close duration has been measured.

<aside class="case-glossary" aria-label="Finance glossary">
  <p class="eyebrow">A quick finance glossary</p>
  <dl>
    <div><dt>Month-end close</dt><dd>Finishing and reviewing the month's accounting records.</dd></div>
    <div><dt>Ledger / books</dt><dd>The company's accounting records.</dd></div>
    <div><dt>Reconciliation</dt><dd>Explaining differences between bank activity and the books.</dd></div>
    <div><dt>Outstanding check</dt><dd>A payment recorded in the books that has not cleared the bank by the cutoff.</dd></div>
    <div><dt>Journal entry</dt><dd>An accounting entry that changes the books when posted; matching does not create one.</dd></div>
    <div><dt>Invoice / purchase order (PO)</dt><dd>A supplier's payment request / the buyer's order; purchase context, not proof of bank clearance.</dd></div>
    <div><dt>Controller / sign-off</dt><dd>The finance reviewer / their recorded approval of the prepared reconciliation.</dd></div>
  </dl>
</aside>

## Why I chose this problem

**Provisional roles:** a Senior General Ledger Accountant prepares USD cash reconciliations at a lean US mid-market company; a Controller owns policy and reviews. Responsibilities and problem severity need interview validation.

> **Job to support:** resolve uncertain payments and submit a defensible reconciliation without repeatedly assembling the same evidence across systems.

Secondary research raised a design question: how should people oversee agents that can initiate reconciliation actions? Vendor offerings and finance AI research informed this exploration, not target-user demand. [BlackLine announcement](https://investors.blackline.com/news-releases/news-release-details/blackline-advances-governed-ai-finance-general-availability), [KPMG survey](https://kpmg.com/xx/en/media/press-releases/2026/05/ai-adoption-in-finance-doubles-but-assurance-readiness-determines-who-wins.html)

I chose a bounded scenario before primary research. It makes interactions testable without validating the problem or a production investment. Next, I need to establish whether evidence gathering is a meaningful bottleneck for these users.

### An illustrative model, not an outcome

| Unvalidated inputs for one team | Hypothetical baseline | Hypothetical alternative |
|---|---:|---:|
| Exceptions handled each month | 100 | 100 |
| Active handling time per exception | 8 minutes | 5 minutes |
| Monthly handling time | 13.3 hours | 8.3 hours |

**No productivity gain has been observed.** `100 × (8 − 5) ÷ 60 = 5 hours/month`, a 37.5% difference in assumed handling time. Volume, baseline, and alternative time are invented planning inputs, not measurements, benchmarks, or a forecast.

Handling effort is different from elapsed close duration. Other tasks, dependencies, approvals, errors, and rework remain unmeasured; integration and operating costs are excluded. This model cannot establish a shorter close.

<figure>
  <img src="/projects/finodus/01-workspace.png" alt="Finodus workspace showing complete source coverage, bank and book balances, an unresolved finding, and preparation progress." loading="lazy" />
  <figcaption>The workspace connects the next investigation to the account's overall readiness.</figcaption>
</figure>

## One withdrawal made the trust problem concrete

At September 30, two legitimate Harbor Supply payments are each **$4,800**. The bank feed lacks a reference. Choosing the nearest date could mark the wrong payment as cleared.

```mermaid
flowchart TD
    B["Bank withdrawal B-104<br/>$4,800 · reference missing"] --> C["Two plausible ledger payments"]
    C --> P1["PAY-817 · check 1042"]
    C --> P2["PAY-829 · check 1043"]
    E["Original bank image<br/>identifies check 1042"] --> P1
    P1 --> M["Human confirms match<br/>Cash balances unchanged"]
    M --> O["Document check 1043 as outstanding<br/>using issue record and complete cutoff data"]
    P2 --> O
    O --> R["Submit evidence package<br/>Controller reviews independently"]
```

**My most important design decision:** separate permission from evidence sufficiency. The $4,800 payment is below the $5,000 example cap, but ambiguity still requires review. I accepted extra review work so a low amount could not substitute for verification. The evidence requirements and action consequences were design decisions implemented through AI-assisted code.

| Agent mode | Permission contract |
|---|---|
| Assist | Investigate on request; a person confirms matches. |
| Watch | Investigate continuously; make no automatic record changes. |
| Autonomous | Record only policy-eligible matches; escalate evidence conflicts. |

These are intended permission contracts. This fixture demonstrates the human review hold; it does not implement or evaluate a general autonomous matching service.

<figure>
  <img src="/projects/finodus/02-autonomy-policy.png" alt="Autonomy dialog showing three operating modes, a USD 5,000 limit, required evidence gates, policy ownership, and the hold on this ambiguous item." loading="lazy" />
  <figcaption>The Controller owns policy. The cap limits match value, not acceptable variance. No item in this fixture is eligible for autonomous execution.</figcaption>
</figure>

## Turn evidence into a reviewable decision

I set and reviewed the scope, permission contracts, evidence hierarchy, state rules, and acceptance conditions. Codex helped develop and implement them. Coding directly from the task flow made recovery testable; the information architecture remains provisional.

### 1. Explain the recommendation where the decision happens

<figure>
  <img src="/projects/finodus/03-investigation.png" alt="Investigation showing both ledger candidates alongside the original cleared-check image, extracted fields, linked purchase records, and the explicit confirmation preview." loading="lazy" />
  <figcaption>Compare the original source and alternatives before recording a relationship.</figcaption>
</figure>

- Compare both candidates beside the original image and extracted fields.
- Trace the choice through **B-104 → check 1042 → PAY-817 / GL-204 → invoice → PO**.
- Preview the exact relationship before saving; explain that cash balances stay unchanged.

I chose inspectable evidence over an unexplained confidence score. Invoices support the purchase; the bank image identifies clearance.

The supplied candidates, image, and extraction are scripted. Correct selection in this fixture cannot demonstrate AI matching or extraction accuracy.

### 2. Explain why the agent stops

```mermaid
flowchart LR
    W["Watch mode"] --> H["Human confirmation required"]
    A["Autonomous mode"] --> G{"Limit and evidence<br/>requirements satisfied?"}
    G -->|No| H
    G -->|Yes| X["Eligible automatic match<br/>Product direction beyond this fixture"]
```

| Moment of doubt | Interface response | Intended business benefit |
|---|---|---|
| Has everything arrived? | Cutoff coverage and source versions; block incomplete preparation. | Avoid premature submission. |
| Why this payment? | Alternatives, original evidence, and specific matching fields. | Reduce repeated evidence gathering. |
| Did my action save? | Pending, failed, and uncertain results; check status before retrying. | Avoid duplicate actions and rework. |
| Can I correct it? | Unmatch with a reason; retain earlier actions and package versions. | Make review and recovery reconstructable. |

**Unresolved risk: users may misread Watch.** Current finding/policy copy explains the restriction; the short mode label is untested. I would evaluate “Watch — investigates only; changes need your confirmation,” with actor and action scope at confirmation. This proposed revision needs testing. Copy must describe enforced behavior, not replace permission checks.

### 3. Separate a recorded match from a completed reconciliation

<figure>
  <img src="/projects/finodus/04-outstanding-treatment.png" alt="Outstanding-check investigation showing the existing payment, cutoff evidence, follow-up owner and date, and a timing treatment that creates no journal entry." loading="lazy" />
  <figcaption>An outstanding check explains timing without another ledger entry.</figcaption>
</figure>

Check 1043 already reduced the books. Outstanding treatment explains timing; recording another payment would duplicate it. [Accounting basis: OpenStax](https://openstax.org/books/principles-financial-accounting/pages/8-6-define-the-purpose-of-a-bank-reconciliation-and-prepare-a-bank-reconciliation-and-its-associated-journal-entries)

<figure>
  <img src="/projects/finodus/06-independent-review.png" alt="Controller's independent review package showing the balance bridge, linked decisions, preserved evidence snapshot, and sign-off or return actions." loading="lazy" />
  <figcaption>A preserved package supports a separate review decision.</figcaption>
</figure>

**$124,800 bank balance − $4,800 outstanding check = $120,000 book balance.** The unexplained difference becomes zero; the outstanding check and its follow-up remain visible.

```mermaid
stateDiagram-v2
    [*] --> Preparation
    Preparation --> Review: Preparer submits supported package
    Review --> SignedOff: Controller signs off
    Review --> Returned: Controller records correction reason
    Returned --> Review: Preparer revises and submits a new version
    SignedOff --> Preparation: Controller reopens with a reason
    note right of Review
        Submitted evidence and decisions
        remain preserved as a snapshot
    end note
```

### What the working prototype actually demonstrates

- **Working interactions:** candidate comparison, explicit confirmation, outstanding-check treatment, submission, return/reopen, and a replayable tour.
- **Deterministic state rules:** fixture-specific evidence and role checks, safe retries, and retained review snapshots, persisted in the browser.
- **Design implementation:** Figma for palette, brand, and preliminary dashboard exploration; React/TypeScript/Vite, Bklit, Phosphor, responsive hierarchy, and reduced-motion support.
- **Engineering checks:** 15 unit and 10 scripted browser checks cover the implemented paths. They do not establish user comprehension, productivity, model accuracy, production security, or complete accessibility conformance.

AI findings, source retrieval, save outcomes, and identities are simulated. The role switch is a research control, not authentication; local snapshots are not tamper-proof audit storage. There is no live model, bank/ERP connection, or shared backend. [Explore the source on GitHub](https://github.com/IrfanKurnia33/finodus-reconciliation/tree/main).

## Validate understanding before expanding autonomy

**What I learned through design and implementation**

- Permissions, evidence, saves, and review need separate states; one “done” indicator would conceal unfinished work.
- Watch makes investigation value testable before granting execution authority. Its usefulness remains unvalidated.
- Recovery belongs in the initial experience to expose misunderstanding of uncertainty and corrections.

**Future plan: establish the need, then evaluate the interaction**

First, walk through recent closes with accountants and Controllers: establish volume, sources, responsibilities, handling time, and delays. Revise the scope if the assumed bottleneck is not material. Then run the formative round:

| Plan | What I will observe |
|---|---|
| Recruit 4 preparing accountants and 2 Controllers; 45–60 minutes each. | Recent reconciliation experience and actual responsibilities. |
| Ask what Watch will do before any financial action; record tour exposure. | Whether users distinguish investigation, manual confirmation, and autonomous execution. |
| Preparers resolve September's finding and prepare submission; do not name the correct check. | Source-based explanation, timing interpretation, assistance, and perceived control. Correct selection alone is insufficient because the fixture supplies explanatory hints. |
| Controllers inspect a submitted package, then practice returning it. | Decision reconstruction, review boundaries, and actionable feedback. |
| Counterbalance missing-evidence / mistaken-match fixtures for preparers. | Recognition, recovery, and retained history. |

**Revision gates:** all 6 distinguish Watch investigation from financial writes; all 4 preparers justify the supported payment using the source; both Controllers explain the bridge and review status. Any authority/accounting misconception triggers revision and retesting. Small-sample gates are not population success rates or evidence that autonomous operation is safe.

Prototype task timing can reveal interaction friction. A later operational pilot with real source retrieval, representative cases, and comparable current workflows would be needed to estimate productivity, including review, failures, and rework. A separate end-to-end baseline would be needed to assess overall close duration.

> All screenshots show actual prototype states with synthetic data. The completed outcome of this project is a testable interaction and control model; business impact remains a research question.
