Future Updates — Cryptalism Governance Protocol (CGP)
This document outlines planned updates and enhancements for the Cryptalism Governance Protocol.
The goal is to progressively decentralize the definition, principles, and policy levers of Cryptalism, starting with pull-request governance and evolving into a fully on-chain, verifiable system.

1. Governance Mechanics
✅ Current (MVP):

Pull requests to /spec directory (manifesto, principles, policy).

Off-chain voting via Snapshot (human-only: Gitcoin Passport threshold).

CI enforces schema validation and preview builds.

🔜 Phase 1 Updates:

Quadratic voting integration in Snapshot.

Weighted votes combining Humanity + Reputation scores.

Automatic IPFS pinning for proposed spec changes.

🚀 Phase 2:

Add stake-weighted component (ALT/CBYC governance tokens).

Conviction voting for “living definition” changes.

On-chain SpecRegistry smart contract to store current version hash and metadata.

🌐 Phase 3:

Migrate all governance logic on-chain (Polygon or app-chain rollup).

Real-time integration with AltReserve governance for policy sync.

Optional app-chain for CGP + AltReserve combined governance.

2. Voting Rules Evolution
Definition changes: Higher quorum + longer timelock (default: 15% quorum, 120h delay).

Principle changes: Mid quorum/timelock (default: 10%, 72h delay).

Minor edits: Low quorum/timelock (default: 5%, 24h delay).

Future update: Dynamic quorum — quorum requirements scale with number of active voters and historical participation.

3. Identity & Reputation
Current: Humanity check (Gitcoin Passport score >= threshold).

Next:

ReputationOracle: Pull contribution attestations from EAS (Ethereum Attestation Service).

Builder badges for code commits, MRV submissions, event participation.

Decay system: reputation slowly decreases without ongoing contribution.

4. Security & Integrity
Signed commits required for /spec changes.

Protected branches + required status checks.

Timelock guardian can pause merges only for security incidents (must publish report).

Future update: On-chain multisig guardian with transparent actions.

5. Public Record & Transparency
Every change is:

Diff-viewable in GitHub PR.

Stored in IPFS/Arweave with CID references in changelog.

Linked to voter roll-call + final tallies.

Future update: On-chain changelog with event logs for every merge.

6. UX Enhancements
Proposal diff viewer inside the Cryptalist UI.

“Propose change” button opens PR template prefilled with /spec sections.

Wallet-based login for voters (Web3Auth, RainbowKit).

Live countdown timers for active votes.

7. AltReserve Integration
Phase 2: AltReserve policy weights informed by CGP outcomes.

Example: If principle changes affect “economic inclusion,” AltReserve multipliers update automatically.

Phase 3: Joint governance sessions where some votes affect both CGP spec and AltReserve treasury allocations.

Note for contributors:
All future updates will be discussed and voted on through the same governance flow they seek to modify. This ensures the evolution of Cryptalism remains transparent, inclusive, and self-governed.

