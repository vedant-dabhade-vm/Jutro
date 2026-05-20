import {
    Button,
    Card,
} from '@jutro/components';

import {
    AccessTimeIcon,
    CoverageIcon,
} from '@jutro/icons';

import { useTranslator } from '@jutro/locale';
import React from 'react';

import messages from './RecentActivityCard.messages';
import styles from './RecentActivityCard.module.scss';

export const RecentActivityCard = (): JSX.Element => {
    const translator = useTranslator();

    

    
    return (
        <div className={styles.wrapper}>
            <div className={styles.sectionTitle}>
                {translator(messages.recentActivity)}
            </div>

            <Card
                isPanel
                fullWidth
                className={styles.card}
            >
                <div className={styles.activityList}>
                    <div className={styles.activityItem}>
                        <div className={styles.activityInfo}>
                            <AccessTimeIcon className={styles.icon} />

                            <div className={styles.content}>
                                <div className={styles.title}>
                                    {translator(
                                        messages.policyRenewalTitle
                                    )}
                                </div>

                                <div className={styles.date}>
                                    {translator(
                                        messages.policyRenewalDate
                                    )}
                                </div>
                            </div>
                        </div>

                        <Button
                            className={styles.actionButton}
                            label={translator(messages.view)}
                            variant="tertiary"
                        
                        />
                    </div>

                    <div className={styles.divider} />

                    <div className={styles.activityItem}>
                        <div className={styles.activityInfo}>
                            <CoverageIcon className={styles.icon} />

                            <div className={styles.content}>
                                <div className={styles.title}>
                                    {translator(
                                        messages.discountAppliedTitle
                                    )}
                                </div>

                                <div className={styles.date}>
                                    {translator(
                                        messages.discountAppliedDate
                                    )}
                                </div>
                            </div>
                        </div>

                        <Button
                            className={styles.actionButton}
                            label={translator(messages.details)}
                            variant="tertiary"
                          
                        />
                    </div>
                </div>
            </Card>
        </div>
    );
};