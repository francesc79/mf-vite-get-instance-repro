# Module Federation Vite getInstance repro

Minimal reproduction for the Vite plugin/runtime instance mismatch:

- `@module-federation/vite` creates a host runtime instance during Vite dev bootstrap.
- That instance is visible in `globalThis.__FEDERATION__.__INSTANCES__`.
- `getInstance()` from `@module-federation/enhanced/runtime` returns `null`.
- `getInstance()` from `@module-federation/runtime` also returns `null`.

No product-specific code or names are used.

## Versions

- `@module-federation/vite@1.15.1`
- `@module-federation/enhanced@2.3.3`
- `@module-federation/runtime@2.3.3`
- `vite@7.3.2`
- `typescript@5.9.3`

## Install

```bash
pnpm install
```

## Run

```bash
pnpm dev
```

Open:

```text
http://127.0.0.1:4173
```

The page prints the runtime state automatically. Click `Inspect runtime state` to refresh it.

## Observed

```json
{
  "enhancedRuntimeGetInstanceReturnedNull": true,
  "enhancedRuntimeGetInstanceName": null,
  "runtimeGetInstanceReturnedNull": true,
  "runtimeGetInstanceName": null,
  "globalInstanceNames": ["__mfe_internal__host_app"]
}
```

## Expected

`getInstance()` should return the runtime instance created by the Vite plugin, or the plugin/runtime should expose a documented accessor for that instance.

The instance exists globally, but `getInstance()` returns the module-scoped `FederationInstance`, which is not assigned by `createInstance()`.

## Why this matters

Application code that follows the public runtime API naturally tries:

```ts
import { getInstance } from '@module-federation/enhanced/runtime';

const enhancedInstance = getInstance();
```

or:

```ts
import { getInstance } from '@module-federation/runtime';

const runtimeInstance = getInstance();
```

In Vite dev mode, both return `null` even though the plugin-created host instance exists. Applications then need unsupported global-instance lookup or a second manual runtime instance.

## Suggested fix direction

One of these would make the behavior predictable:

- make `createInstance()` update the same module-scoped instance returned by `getInstance()`;
- have the Vite plugin use `init()` when it creates the host runtime instance;
- expose/document an official Vite-plugin-safe accessor for the plugin-created instance.
