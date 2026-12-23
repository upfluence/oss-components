/// <reference types="ember-source/types" />

declare module 'ember-intl/test-support' {
  function setupIntl(...args: unknown[]): unknown;
  function setLocale(localeName: string | string[]): Promise<void>;
  function addTranslations(localeName: string, translations: Record<string, unknown>): Promise<void>;
}

declare module 'ember-cli-code-coverage/test-support' {
  export function forceModulesToBeLoaded(filterFunction?: (type: string, moduleName: string) => boolean): void;
  export function sendCoverage(): Promise<void>;
}

declare const Testem: {
  afterTests(callback: (config: unknown, data: unknown, done: () => void) => void): void;
};
