import { getInstance as getEnhancedInstance, type ModuleFederation } from '@module-federation/enhanced/runtime';
import { getInstance as getRuntimeInstance } from '@module-federation/runtime';
import './style.css';

type FederationGlobal = typeof globalThis & {
  __FEDERATION__?: {
    __INSTANCES__?: ModuleFederation[];
  };
};

const app = document.querySelector<HTMLDivElement>('#app')!;

app.innerHTML = `
  <h1>Module Federation Vite getInstance repro</h1>
  <p>
    The Vite plugin creates a runtime instance during host bootstrap. This page checks
    whether <code>getInstance()</code> can retrieve that plugin-created instance from both
    <code>@module-federation/enhanced/runtime</code> and <code>@module-federation/runtime</code>.
  </p>
  <button id="inspect">Inspect runtime state</button>
  <pre id="log"></pre>
`;

const logNode = document.querySelector<HTMLPreElement>('#log')!;

function getGlobalInstances() {
  return ((globalThis as FederationGlobal).__FEDERATION__?.__INSTANCES__ ?? []).filter(Boolean);
}

function inspect() {
  const enhancedInstance = getEnhancedInstance();
  const runtimeInstance = getRuntimeInstance();
  const globalInstances = getGlobalInstances();

  logNode.textContent = JSON.stringify(
    {
      enhancedRuntimeGetInstanceReturnedNull: enhancedInstance === null,
      enhancedRuntimeGetInstanceName: enhancedInstance?.options.name ?? null,
      runtimeGetInstanceReturnedNull: runtimeInstance === null,
      runtimeGetInstanceName: runtimeInstance?.options.name ?? null,
      globalInstanceNames: globalInstances.map(instance => instance.options.name),
    },
    null,
    2,
  );
}

document.querySelector<HTMLButtonElement>('#inspect')!.addEventListener('click', inspect);
inspect();
