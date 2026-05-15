import React, { useEffect, useState } from 'react';

import { getAutoPolicyDetailsApi } from '../../../Api/PersonalAuto/autoPolicyApi';
import type { AutoPolicy } from '../../../Interfaces/personalAutoInterfaces';

import { AutoPolicyPageView } from './AutoPolicyPageView';

export const AutoPolicyPage = (): JSX.Element | null => {
    const [policy, setPolicy] = useState<AutoPolicy | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [hasError, setHasError] = useState(false);

    const mapAutoPolicyToHeader = (autoPolicy: AutoPolicy) => ({
        policyType: autoPolicy.policyType,
        policyNumber: autoPolicy.policyNumber,
        status: autoPolicy.status,
        endDate: autoPolicy.endDate,
    });

    useEffect(() => {
        const loadPolicy = async () => {
            try {
                setIsLoading(true);

                const data = await getAutoPolicyDetailsApi();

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
        <AutoPolicyPageView
            policy={policy}
            headerData={mapAutoPolicyToHeader(policy)}
            onBack={() => window.history.back()}
        />
    );
};
