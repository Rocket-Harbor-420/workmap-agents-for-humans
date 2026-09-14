# WorkMap Safe Opportunity Agent — Agents for Humans draft

WorkMap Safe Opportunity Agent is an offline prototype for professionals who
must triage many earning opportunities without confusing an advertised prize
with verified income. It normalizes an opportunity record, checks evidence and
economic risk, and returns an explainable decision:

- `verified-income` only when a payout receipt **and** a subsequent Ledger
  balance increase are both proven;
- `conditional` when an operator must review eligibility, escrow, or an
  external requirement;
- `exclude` when the record contains a prohibited risk signal or lacks the
  evidence needed for a safe claim.

The prototype uses synthetic fixtures only. It makes no network calls, does
not create AWS or Devpost accounts, does not handle credentials or wallet
keys, does not sign transactions, and does not move funds. The Strands adapter
exposes the same side-effect-free triage tool without invoking a model
provider. This safe core is published with explicit attribution; AWS, video,
and Devpost steps remain separate decisions.

## Why it matters

Opportunity boards mix genuine awards, internal balances, unfunded escrows,
duplicate tasks, paid-entry traps, and requests for secrets. WorkMap keeps the
operator in control and explains why an item may or may not be pursued.

## Local demonstration

`demo.html` loads three synthetic records and displays the decision, reasons,
and next safe step. Run the local checks from this directory:

```text
node agent.test.mjs
node demo.test.mjs
..\agents-for-humans-workmap\.venv\Scripts\python.exe -m unittest -v test_strands_agent.py
```

The architecture diagram is in `architecture.mmd`. The project is licensed
under MIT. No private submission material, credentials, wallet addresses, or
personal data are included. Before any contest submission, the entrant must
confirm that the project is new for the submission period, disclose any reused
work, and select one official track.
