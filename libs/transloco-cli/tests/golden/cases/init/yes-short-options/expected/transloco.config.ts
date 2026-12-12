import type { TranslocoGlobalConfig } from '@jsverse/transloco';

const config: TranslocoGlobalConfig = {
  rootTranslationsPath: 'src/assets/i18n',
  langs: [ 'de', 'it' ],
  keysManager: { output: 'src/assets/i18n' }
};

export default config;