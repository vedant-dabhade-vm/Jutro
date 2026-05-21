import { Button } from '@jutro/components';

import { AccessTimeIcon } from '@jutro/icons';

import { useTranslator } from '@jutro/locale';
import React from 'react';

import messages from './EstimatedTimeCard.messages';
import styles from './EstimatedTimeCard.module.scss';

export const EstimatedTimeCard = (): JSX.Element => {
    const translator = useTranslator();

    const handleStartReporting = (): void => {
        console.log('Start Reporting clicked');
    };

    return (
        <div className={styles.card}>
            <div className={styles.timeInfo}>
                <AccessTimeIcon className={styles.icon} />

                <div className={styles.timeText}>
                    {translator(messages.estimatedTime)}
                </div>
            </div>

            <Button
                label={translator(messages.startReporting)}
                variant="primary"
                className={styles.button}
                onClick={handleStartReporting}
            />
        </div>
    );
};