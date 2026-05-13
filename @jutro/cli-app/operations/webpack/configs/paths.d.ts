import { ConfigPathsType } from '../../createPaths';
type ConfigWithPublicUrlOrPath = ConfigPathsType & {
    publicUrlOrPath: string;
};
declare const create: (additionalPaths?: Record<string, string>) => ConfigWithPublicUrlOrPath;
export default create;
