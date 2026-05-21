import React from 'react';

import { Card ,Button} from '@jutro/components';

import { useTranslator } from '@jutro/locale';

import { ActiveClaimStepper } from '../ActiveClaimStepper/ActiveClaimStepper';

import messages from './ActiveClaimCard.messages';
import styles from './ActiveClaimCard.module.scss';

export const ActiveClaimCard = (): JSX.Element => {
    const translator = useTranslator();

    return (
        <Card fullWidth
            isPanel
            className={styles.card}
        >
            <div className={styles.header}>
                <div className={styles.headerTitle}>
                    {translator(messages.activeClaim)}
                </div>

              <Button
    variant="tertiary"
    className={styles.timelineButton}
    label={translator(messages.timeline)}
/>
            </div>

            <div className={styles.content}>
                <div className={styles.topSection}>
                    <div>
                        <div className={styles.claimTitle}>
                            {translator(messages.collision)}
                        </div>

                        <div className={styles.claimDate}>
                            {translator(messages.filedDate)}
                        </div>
                    </div>

                    <div className={styles.statusBadge}>
                        {translator(messages.inReview)}
                    </div>
                </div>

                <ActiveClaimStepper />
            </div>

            <div className={styles.bottomCards}>
                <div className={styles.infoCard}>
                    <div className={styles.infoLabel}>
                        {translator(messages.estimatedResolution)}
                    </div>

                    <div className={styles.infoValue}>
                        {translator(messages.estimatedDate)}
                    </div>
                </div>

                <div className={styles.infoCard}>
                    <div className={styles.infoLabel}>
                        {translator(messages.totalDamage)}
                    </div>

                    <div className={styles.infoValue}>
                        {translator(messages.damageAmount)}
                    </div>
                </div>
            </div>
        </Card>
    );
};