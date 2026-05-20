import type { PolicyDocument } from '../../Interfaces/commonInterfaces';

export const getHomeownersRenewalPackageApi =
    async (): Promise<PolicyDocument | null> =>
        Promise.resolve({
            id: 'home-renewal-2026',
            title: 'Renewal Package',
            description: 'Complete 2026 home policy terms and conditions.',
            fileMeta: 'PDF • 5.1 MB',
            downloadUrl: '/home/renewal/home-renewal-2026.pdf',
        });
