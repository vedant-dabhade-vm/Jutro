import { AxiosResponse } from 'axios';
import AnonymousTokenStorage from '../services/AnonymousTokenStorage';
export declare const createAnonymousTokenResponseHandler: (anonymousTokenStorage: AnonymousTokenStorage) => (response: AxiosResponse) => AxiosResponse;
