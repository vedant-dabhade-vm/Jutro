import {
    Button,
    Card,
} from '@jutro/components';

import {
    AccessTimeIcon,
    CoverageIcon,
    PersonIcon,
} from '@jutro/icons';

import { useTranslator } from '@jutro/locale';
import React from 'react';

import messages from './SecurityOverviewCard.messages';
import styles from './SecurityOverviewCard.module.scss';

export const SecurityOverviewCard = (): JSX.Element => {
    const translator = useTranslator();

    return (
        <Card
            isPanel
            fullWidth
            className={styles.card}
        >
            <div className={styles.topSection}>
                <div className={styles.securityInfo}>
                    <div className={styles.iconContainer}>
                        <CoverageIcon className={styles.mainIcon} />
                    </div>

                    <div className={styles.content}>
                        <div className={styles.title}>
                            {translator(messages.accountSecurityTitle)}
                        </div>

                        <div className={styles.description}>
                            {translator(
                                messages.accountSecurityDescription
                            )}
                        </div>
                    </div>
                </div>

                <div className={styles.actions}>
                    <Button
                         className={styles.largeButton}
                        label={translator(messages.changePassword)}
                        variant="secondary"
                     
                    />

                    <Button
                         className={styles.largeButton}
                        label={translator(messages.update2FA)}
                        variant="primary"
                     
                    />
                </div>
            </div>

            <div className={styles.infoCards}>
                <div className={styles.infoCard}>
                    <AccessTimeIcon className={styles.infoIcon} />

                    <div className={styles.infoTitle}>
                        {translator(messages.lastLoggedInTitle)}
                    </div>

                    <div className={styles.infoValue}>
                        {translator(messages.lastLoggedInValue)}
                    </div>
                </div>

                <div className={styles.infoCard}>
                    <CoverageIcon
                        className={`${styles.infoIcon} ${styles.successIcon}`}
                    />

                    <div className={styles.infoTitle}>
                        {translator(messages.identityStatusTitle)}
                    </div>

                    <div className={styles.infoValue}>
                        {translator(messages.identityStatusValue)}
                    </div>
                </div>

                <div className={styles.infoCard}>
                    <PersonIcon
                        className={`${styles.infoIcon} ${styles.errorIcon}`}
                    />

                    <div className={styles.infoTitle}>
                        {translator(messages.legacyContactTitle)}
                    </div>

                    <div className={styles.infoValue}>
                        {translator(messages.legacyContactValue)}

                        <span className={styles.linkText}>
                            {translator(messages.addNow)}
                        </span>
                    </div>
                </div>
            </div>
        </Card>
    );
};