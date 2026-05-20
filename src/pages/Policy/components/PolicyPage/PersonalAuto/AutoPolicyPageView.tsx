import React, { useState } from 'react';
import type { AutoPolicy } from '../../../Interfaces/personalAutoInterfaces';
import type { PolicyHeaderData } from '../../../Interfaces/commonInterfaces';

import { AutoPolicySummaryCard } from '../../PolicySummaryCard/PersonalAuto/AutoPolicySummaryCard';
import { AutoDigitalIdCard } from '../../DigitalIdCard/PersonalAuto/AutoDigitalIdCard';

import { AwaitingSignatureCard } from '../../AwaitingSignatureCard/AwaitingSignatureCard';
import { PolicyHeaderCard } from '../../PolicyHeaderCard/PolicyHeaderCard';
import { ChangeRequestsCard } from '../../ChangeRequestsCard/ChangeRequestsCard';
import { PremiumInvoicesCard } from '../../PremiumInvoicesCard/PremiumInvoicesCard';
import { BinderLetterCard } from '../../BinderLetterCard/BinderLetterCard';
import { RenewalPackageCard } from '../../RenewalPackageCard/RenewalPackageCard';
import { RenewalHistoryCard } from '../../RenewalHistoryCard/RenewalHistoryCard';

import { getAutoPremiumInvoicesApi } from '../../../Api/PersonalAuto/autoPremiumInvoicesApi';
import { getAutoBinderLetterApi } from '../../../Api/PersonalAuto/autoBinderLetterApi';
import { getAutoRenewalPackageApi } from '../../../Api/PersonalAuto/autoRenewalPackageApi';
import { getAutoAwaitingSignatureApi } from '../../../Api/PersonalAuto/autoAwaitingSignatureApi';
import { getAutoChangeRequestsApi } from '../../../Api/PersonalAuto/autoChangeRequestsApi';
import { getAutoRenewalHistoryApi } from '../../../Api/PersonalAuto/autoRenewalHistoryApi';

import styles from '../PolicyPage.module.scss';

interface Props {
    policy: AutoPolicy;
    headerData: PolicyHeaderData;
    onBack: () => void;
}

export const AutoPolicyPageView = ({
    policy,
    headerData,
}: Props): JSX.Element => {
    const [isExpanded, setIsExpanded] = useState(false);

    return (
        <div className={styles.policyPage}>
            <div className={styles.policyContainer}>
                <PolicyHeaderCard
                    policy={headerData}
                    onRequestChange={() => {}}
                    onRenew={() => {}}
                />

                <div className={styles.policyGrid}>
                    {/* LEFT */}
                    <div className={styles.policyLeft}>
                        <AutoDigitalIdCard policy={policy} />
                        <AwaitingSignatureCard
                            fetchAwaitingSignature={getAutoAwaitingSignatureApi}
                        />
                    </div>

                    {/* RIGHT */}
                    <div className={styles.policyRight}>
                        <AutoPolicySummaryCard
                            policy={policy}
                            isExpanded={isExpanded}
                            onToggleExpand={() => setIsExpanded(p => !p)}
                        />
                        <ChangeRequestsCard
                            fetchChangeRequests={getAutoChangeRequestsApi}
                        />
                    </div>

                    {/* DOCUMENTS ROW */}
                    <div className={styles.policyFullRow}>
                        <div className={styles.policyDocumentsGrid}>
                            <RenewalPackageCard
                                fetchRenewalPackage={getAutoRenewalPackageApi}
                            />
                            <PremiumInvoicesCard
                                fetchInvoices={getAutoPremiumInvoicesApi}
                            />
                            <BinderLetterCard
                                fetchBinderLetter={getAutoBinderLetterApi}
                            />
                        </div>
                    </div>

                    <div className={styles.policyFullRow}>
                        <RenewalHistoryCard
                            fetchRenewalHistory={getAutoRenewalHistoryApi}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};
