import React, { useState } from 'react';
import type { HomeownersPolicy } from '../../../Interfaces/homeownersInterfaces';
import type { PolicyHeaderData } from '../../../Interfaces/commonInterfaces';

import { HomeownersDigitalIdCard } from '../../DigitalIdCard/Homeowners/HomeownersDigitalIdCard';
import { HomeownersPolicySummaryCard } from '../../PolicySummaryCard/Homeowners/HomeownersPolicySummaryCard';

import { AwaitingSignatureCard } from '../../AwaitingSignatureCard/AwaitingSignatureCard';
import { PolicyHeaderCard } from '../../PolicyHeaderCard/PolicyHeaderCard';
import { ChangeRequestsCard } from '../../ChangeRequestsCard/ChangeRequestsCard';
import { PremiumInvoicesCard } from '../../PremiumInvoicesCard/PremiumInvoicesCard';
import { BinderLetterCard } from '../../BinderLetterCard/BinderLetterCard';
import { RenewalPackageCard } from '../../RenewalPackageCard/RenewalPackageCard';
import { RenewalHistoryCard } from '../../RenewalHistoryCard/RenewalHistoryCard';

import { getHomeownersPremiumInvoicesApi } from '../../../Api/Homeowners/homeownersPremiumInvoicesApi';
import { getHomeownersBinderLetterApi } from '../../../Api/Homeowners/homeownersBinderLetterApi';
import { getHomeownersRenewalPackageApi } from '../../../Api/Homeowners/homeownersRenewalPackageApi';
import { getHomeownersAwaitingSignatureApi } from '../../../Api/Homeowners/homeownersAwaitingSignatureApi';
import { getHomeownersChangeRequestsApi } from '../../../Api/Homeowners/homeownersChangeRequestsApi';
import { getHomeownersRenewalHistoryApi } from '../../../Api/Homeowners/homeownersRenewalHistoryApi';

import styles from '../PolicyPage.module.scss';

interface Props {
    policy: HomeownersPolicy;
    headerData: PolicyHeaderData;
    onBack: () => void;
}

export const HomeownersPolicyPageView = ({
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
                        <HomeownersDigitalIdCard policy={policy} />
                        <AwaitingSignatureCard
                            fetchAwaitingSignature={
                                getHomeownersAwaitingSignatureApi
                            }
                        />
                    </div>

                    {/* RIGHT */}
                    <div className={styles.policyRight}>
                        <HomeownersPolicySummaryCard
                            policy={policy}
                            isExpanded={isExpanded}
                            onToggleExpand={() => setIsExpanded(p => !p)}
                        />
                        <ChangeRequestsCard
                            fetchChangeRequests={getHomeownersChangeRequestsApi}
                        />
                    </div>

                    {/* DOCUMENTS ROW */}
                    <div className={styles.policyFullRow}>
                        <div className={styles.policyDocumentsGrid}>
                            <RenewalPackageCard
                                fetchRenewalPackage={
                                    getHomeownersRenewalPackageApi
                                }
                            />
                            <PremiumInvoicesCard
                                fetchInvoices={getHomeownersPremiumInvoicesApi}
                            />
                            <BinderLetterCard
                                fetchBinderLetter={getHomeownersBinderLetterApi}
                            />
                        </div>
                    </div>

                    <div className={styles.policyFullRow}>
                        <RenewalHistoryCard
                            fetchRenewalHistory={getHomeownersRenewalHistoryApi}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};
