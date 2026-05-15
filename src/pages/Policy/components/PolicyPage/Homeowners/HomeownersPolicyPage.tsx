import React, { useEffect, useState } from 'react';

import { getHomeownersPolicyDetailsApi } from '../../../Api/Homeowners/homeownersPolicyApi';
import type { HomeownersPolicy } from '../../../Interfaces/homeownersInterfaces';

import { HomeownersPolicyPageView } from './HomeownersPolicyPageView';

export const HomeownersPolicyPage = (): JSX.Element | null => {
    const [policy, setPolicy] = useState<HomeownersPolicy | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [hasError, setHasError] = useState(false);

    const mapHomeownersPolicyToHeader = (homePolicy: HomeownersPolicy) => ({
        policyType: homePolicy.policyType,
        policyNumber: homePolicy.policyNumber,
        status: homePolicy.status,
        endDate: homePolicy.endDate,
    });

    useEffect(() => {
        const loadPolicy = async () => {
            try {
                setIsLoading(true);

                const data = await getHomeownersPolicyDetailsApi();

                setPolicy(data);
            } catch {
                setHasError(true);
            } finally {
                setIsLoading(false);
            }
        };

        loadPolicy();
    }, []);

    if (isLoading) {
        return null;
    }

    if (hasError || !policy) {
        return null;
    }

    return (
        <HomeownersPolicyPageView
            policy={policy}
            headerData={mapHomeownersPolicyToHeader(policy)}
            onBack={() => window.history.back()}
        />
    );
};
