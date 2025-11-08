// Declarations for importing .js/.jsx files from TypeScript
// This prevents "Could not find a declaration file for module" errors
declare module '*.js' {
  import type { ComponentType } from 'react';
  const component: ComponentType<unknown>;
  export default component;
}

declare module '*.jsx' {
  import type { ComponentType } from 'react';
  const component: ComponentType<unknown>;
  export default component;
}

declare module '*.json' {
  const value: unknown;
  export default value;
}
