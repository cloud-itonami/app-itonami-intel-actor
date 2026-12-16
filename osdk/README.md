<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-intel-actor — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-intel-actor-v1`
- **Display Name**: Murakumo Intel Actor Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `murakumoIntelActorToRepositoryAnchor` -> `gov.RepositoryAnchor`, `murakumoIntelActorToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (5)
- `MurakumoCell` (PK: `cellId`) — A single cell in the Murakumo planner that declares its legacy-cell identity, phase, required collections, and attestation gates.
- `MurakumoNode` (PK: `nodeId`) — A registered node in the Murakumo mesh that hosts or routes cell invocations.
- `CellInvocation` (PK: `invocationId`) — A request to execute a specific Murakumo cell, evaluated against attestation gates before any effects are emitted.
- `AttestationGate` (PK: `gateId`) — A required attestation that must be present before a cell invocation can emit effects.
- `PutRecordEffect` (PK: `effectId`) — A planned :mst/put-record effect that would be emitted if a cell invocation passes all attestation gates.
