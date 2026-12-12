import type { TranslocoGlobalConfig } from '@jsverse/transloco';

const config: TranslocoGlobalConfig = {
  rootTranslationsPath: 'src/assets/i18n',
  langs: [ 'en', 'es' ],
  keysManager: { output: 'src/assets/i18n' }
};

export default config;