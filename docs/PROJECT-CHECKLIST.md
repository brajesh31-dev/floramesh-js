# Repository checklist coverage

This is the FloraMesh-specific mapping of the larger reference checklist. Entries with the same job share a canonical document instead of competing copies.

| Category | Covered by | Deliberately excluded |
| --- | --- | --- |
| Project identity and legal | [README](../README.md), [license](../LICENSE), [third-party notices](../THIRD_PARTY_NOTICES.md), [package metadata](../package.json) | Duplicate version file and duplicate notices |
| Installation and usage | [README quick start](../README.md#quick-start), [integration recipes](INTEGRATION.md), [API](API.md) | REST endpoints, OpenAPI, authentication config |
| Architecture and design | [Architecture](ARCHITECTURE.md), [performance](PERFORMANCE.md), [compatibility](COMPATIBILITY.md) | Database schema, infrastructure-as-code, service topology |
| Community and disclosures | [Contributing](../CONTRIBUTING.md), [Code of Conduct](../CODE_OF_CONDUCT.md), [Support](../SUPPORT.md), [Privacy](../PRIVACY.md), [Security](../SECURITY.md), [issue and PR forms](https://github.com/brajesh31-dev/floramesh-js/tree/main/.github) | Fictional maintainers, commitments or integrations |
| Tests and delivery | [Testing](TESTING.md), [release guide](RELEASING.md), [verification workflow](https://github.com/brajesh31-dev/floramesh-js/blob/main/.github/workflows/verify.yml), [Pages workflow](https://github.com/brajesh31-dev/floramesh-js/blob/main/.github/workflows/pages.yml) | Separate duplicate CI workflows, cloud services, registry credentials |
| Maintenance references | [Roadmap](../ROADMAP.md), [changelog](../CHANGELOG.md), [design decision](DECISIONS.md) | Invented history, dates or version tags |

An applicable entry remains a real task, not a reason to add a blank file. When an API, renderer or workflow changes, update its canonical guide, run the link check, and update this map only if coverage moves.
