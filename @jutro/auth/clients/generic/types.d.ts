import { requiredAuthorityConfigurationProps } from './constants';
export type AuthorityConfiguration = Record<(typeof requiredAuthorityConfigurationProps)[number], string>;
