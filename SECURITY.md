# Security

Please report suspected vulnerabilities privately through the repository's
[security advisory page](https://github.com/brajesh31-dev/floramesh-js/security/advisories)
if GitHub exposes a private reporting option. If it does not, request a private
contact route without including vulnerability details in a public issue. Keep
general rendering, performance and ordinary integration bugs in the public
issue tracker.

Include the exact package version or commit, affected path (lab, browser
package, geometry worker, or release artifact), environment, observed result
and a minimal safe reproduction. Redact credentials, private scene data and
identifiers. Do not attach real tokens. Share a patch or a non-destructive
test where possible and coordinate disclosure before posting details.

FloraMesh is a rendering library, not a sandbox for untrusted JavaScript.
Placement callbacks run with the host's privileges. A host should validate
externally provided scene parameters, set its own bounds on dimensions and
density, and avoid executing uploaded functions. A large scene, large
teleport or excessive vegetation density can exhaust CPU or graphics
resources without implying an application-level permission bypass.

Prefer SHA- or version-pinned inputs for deployments. Keep the dependency
lockfile under review, verify Actions changes, and recheck both package and
Pages artifacts before publishing. Unit and browser tests are not a substitute
for reviewing current security alerts.
