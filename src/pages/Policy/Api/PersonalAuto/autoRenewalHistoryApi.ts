import type { RenewalHistoryRow } from '../../Interfaces/commonInterfaces';

export const getAutoRenewalHistoryApi = async (): Promise<
    RenewalHistoryRow[]
> =>
    Promise.resolve([
        {
            termPeriod: 'Dec 31, 2025 – Dec 31, 2026',
            policyType: 'Personal Auto',
            premium: '$1,420.00',
            claims: '0',
            status: 'ACTIVE',
        },
        {
            termPeriod: 'Dec 31, 2024 – Dec 31, 2025',
            policyType: 'Personal Auto',
            premium: '$1,380.00',
            claims: '1 Claim',
            status: 'EXPIRED',
        },
        {
            termPeriod: 'Dec 31, 2023 – Dec 31, 2024',
            policyType: 'Personal Auto',
            premium: '$1,290.00',
            claims: '0',
            status: 'EXPIRED',
        },
    ]);
