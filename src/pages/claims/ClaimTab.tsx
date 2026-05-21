import React from 'react';

import { AttentionRequiredCard } from './components/AttentionRequiredCard/AttentionRequiredCard';
import { FNOLCard } from './components/FnolCard/FNOLCard';
import { GlassWindshieldCard } from './components/GlassWindshieldCard/GlassWindshieldCard';
import { SelectedContextCard } from './components/SelectedContextCard/SelectedContextCard';
import { WelcomeHeader } from './components/WelcomeHeader/WelcomeHeader';

import styles from './ClaimTab.module.scss';
import { RoadsideAssistanceCard } from './components/RoadsideAssistanceCard/RoadsideAssistanceCard';
import { ActiveClaimCard } from './components/ActiveClaimSection/ActiveClaimCard/ActiveClaimCard';
import { ActiveClaimSection } from './components/ActiveClaimSection/ActiveClaimSection';
import { InspectionScheduledCard } from './components/ActiveClaimSection/InspectionScheduledCard/InspectionScheduledCard';
import { ExpensesReimbursementCard } from './components/ActiveClaimSection/ExpensesReimbursementCard/ExpensesReimbursementCard';
import { EvidenceDocumentSection } from './components/EvidenceDocumentSection/EvidenceDocumentSection';
import { ClaimDocumentsCard } from './components/EvidenceDocumentSection/ClaimDocumentsCard/ClaimDocumentsCard';
import { ClaimHistorySection } from './components/ClaimHistorySection/ClaimHistorySection';
import { ChatSupportButton } from './ChatSupportButton';
const ClaimTab = (): JSX.Element => {
    return (
        <div className={styles.page}>
            <div className={styles.topSection}>
                <div className={styles.leftTop}>
                    <WelcomeHeader />
                    <SelectedContextCard />
                </div>
                <AttentionRequiredCard />
            </div>

            <div className={styles.bottomSection}>
                <FNOLCard />
                <GlassWindshieldCard />
            </div>

            <div className={styles.roadsideWrapper}>
                <RoadsideAssistanceCard />
            </div>

            <div className={styles.claimSection}>
                <div className={styles.leftSection}>
                    <ActiveClaimCard />
                </div>
                <div className={styles.rightSection}>
                    <InspectionScheduledCard />
                    <ExpensesReimbursementCard />
                </div>
            </div>
            <div className={styles.rightSection}>
                    <EvidenceDocumentSection />
                </div>
                <div className={styles.rightSection}>
                    <ClaimHistorySection />
                </div>
                <ChatSupportButton />
        </div>
    );
};

export default ClaimTab;