import type { TranslocoGlobalConfig } from '@jsverse/transloco';

const config: TranslocoGlobalConfig = {
  rootTranslationsPath: 'projects/shop/src/assets/i18n',
  langs: [ 'en', 'es', 'fr' ],
  keysManager: { output: 'projects/shop/src/assets/i18n' }
};

export default config;