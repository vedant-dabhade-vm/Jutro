import React from 'react';
import { Button } from '@jutro/components';
import { useTranslator } from '@jutro/locale';
import { CoverageIcon, LockOpenIcon, PhoneIcon } from '@jutro/icons';
import messages from './AccountSecurityCard.messages';
import styles from './AccountSecurityCard.module.scss';

export const AccountSecurityCard = (): JSX.Element => {
    const translator = useTranslator();

    return (
        <div className={styles.securityCard}>
            <div className={styles.securityHeader}>
                <CoverageIcon className={styles.securityIcon} />

                <h3 className={styles.securityTitle}>
                    {translator(messages.title)}
                </h3>
            </div>

            <Button
                fullWidth
                variant="primary"
                size="medium"
                icon={LockOpenIcon}
                iconPosition="left"
                label={messages.changePassword}
                className={styles.securityButton}
            />

            <Button
                fullWidth
                variant="primary"
                size="medium"
                icon={PhoneIcon}
                iconPosition="left"
                label={messages.twoFactor}
                className={styles.securityButton}
            />
        </div>
    );
};
