import { Button } from '@jutro/components';
import { useTranslator } from '@jutro/locale';
import React from 'react';

import { PhoneIcon } from '@jutro/icons';

import styles from './ClaimSupportCenterCard.module.scss';
import messages from './ClaimSupportCenterCard.messages';

export const ClaimSupportCenterCard = (): JSX.Element => {
    const translator = useTranslator();

   

    return (
        <div className={styles.card}>
            <div className={styles.content}>
                <div className={styles.title}>
                    {translator(messages.claimSupportCenterTitle)}
                </div>

                <div className={styles.description}>
                    {translator(messages.claimSupportCenterDescription)}
                </div>

                <div className={styles.actions}>
                    <Button
                        className={styles.primaryButton}
                        label={translator(messages.directClaimLine)}
                        icon={PhoneIcon}
                        variant="secondary"
                       
                    />

                    <Button
                        className={styles.secondaryButton}
                        label={translator(messages.emergencyProcedures)}
                        variant="primary"
                       
                    />
                </div>
            </div>
        </div>
    );
};