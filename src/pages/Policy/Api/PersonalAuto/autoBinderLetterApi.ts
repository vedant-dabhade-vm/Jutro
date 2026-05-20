import type { PolicyDocument } from '../../Interfaces/commonInterfaces';

export const getAutoBinderLetterApi =
    async (): Promise<PolicyDocument | null> =>
        Promise.resolve({
            id: 'auto-binder-2026-03',
            title: 'Binder Letter',
            description:
                'Proof of temporary coverage for new vehicle addition.',
            fileMeta: 'PDF • 0.8 MB',
            downloadUrl: '/auto/binder/auto-binder-2024-08.pdf',
        });
