# Documenting Speckle Next self-hosting

Verify behavior in `speckle-next` and configuration in its published alpha chart (`utils/helm/speckle-server` in source). Use the packaged chart for image references. Render the documented overrides together for installation and update before publishing changes.

Write for two starting points: a fresh Enterprise server with a required license key, or a running Next release following the alpha channel. Keep client and model format history separate from deployment instructions.

Under `developers/server/`:

- `getting-started` owns registry access and alpha selection. Link to it from `upgrades/introduction` rather than duplicating version filters or pinning a build.
- `configuration/` covers infrastructure and Secrets. `deployment/kubernetes-with-helm` owns the base install and `deployment/jobs` owns processing workloads.
- `deployment/enterprise-license` covers the key and optional features. Link user-facing availability notes to the relevant heading instead of copying configuration.
