import 'dotenv/config';

export function getConfig(name: string): string {
    return process.env[name];
}

export function getDeployUrl(): string {
    const rawValue = getConfig('DEPLOY_URL');

    return rawValue.endsWith('/')
        ? rawValue.substring(0, rawValue.length - 1)
        : rawValue;
}
