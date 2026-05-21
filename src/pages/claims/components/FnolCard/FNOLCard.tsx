import { Card } from '@jutro/components';
import { useTranslator } from '@jutro/locale';
import React from 'react';

import { ClaimStepper } from '../Stepper/ClaimStepper';
import { EstimatedTimeCard } from '../EstimatedTimeCard/EstimatedTimeCard';

import messages from './FNOLCard.messages';
import styles from './FNOLCard.module.scss';

export const FNOLCard = (): JSX.Element => {
    const translator = useTranslator();

    return (
        <Card fullWidth
            isPanel
            className={styles.card}
        >
            <div className={styles.header}>
                <div>
                    <div className={styles.title}>
                        {translator(messages.title)}
                    </div>

                    <div className={styles.description}>
                        {translator(messages.description)}
                    </div>
                </div>

                <div className={styles.badge}>
                    {translator(messages.badge)}
                </div>
            </div>

            <ClaimStepper />

            <EstimatedTimeCard />
        </Card>
    );
};