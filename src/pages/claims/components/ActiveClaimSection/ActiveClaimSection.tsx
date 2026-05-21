import React from 'react';

import { ActiveClaimCard } from './ActiveClaimCard/ActiveClaimCard';
import { ExpensesReimbursementCard } from './ExpensesReimbursementCard/ExpensesReimbursementCard';
import { InspectionScheduledCard } from './InspectionScheduledCard/InspectionScheduledCard';

import styles from './ActiveClaimSection.module.scss';

export const ActiveClaimSection = (): JSX.Element => {
    return (
        <div className={styles.layout}>
            <div className={styles.leftSection}>
                <ActiveClaimCard />
            </div>

            <div className={styles.rightSection}>
                <InspectionScheduledCard />

                <ExpensesReimbursementCard />
            </div>
        </div>
    );
};