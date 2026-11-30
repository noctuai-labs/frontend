export {};

declare global {
  interface Window {
    envVariables: { DEMO_MODE: string };
  }
}
