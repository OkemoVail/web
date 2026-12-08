# Mote Code 0.1.2 preview

This source snapshot updates the published 0.1.1 Mote fork, retaining the upstream
Claw engine, MIT license, permissions, tools, plugins and MCP support.

- Okemo effort is selected from original user text, not gateway-added context or
  tool schemas. Build disables gateway auto-search; client search permissions stay
  in place. Other providers and the model ID are unchanged.
- Plain `mote` opens in the current terminal. Dashboard `/login` opens browser
  approval; `/logout` stays in Mote. Only sign-in attempts expire after five minutes.
- Browser child stdout cannot contaminate the private login JSON protocol.
- Drag/release selection highlights text and emits OSC52 clipboard writes.
  Acceptance depends on terminal clipboard policy; no global Kitty settings change.
- Account/email greys, Services branding and inline aqua activity are included.

Packages are unsigned/not notarized. Python 3 is required; Linux requires glibc
2.39+. Native CI build/launcher checks are not full interactive OS verification.
Real-account approval, authenticated live tool chat, physical clipboard acceptance
and selection during active work remain unverified. Timing probes are samples,
not latency guarantees. Previous sections of MOTE-FORK.md record historical
intermediate previews; this document describes the 0.1.2 publication snapshot.

The engine's upstream crate version remains 0.1.16; 0.1.2 is the Mote distribution
version. Credentials and earlier installations are not migrated or overwritten.
