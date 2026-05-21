import {
    Button,
    Card,
} from '@jutro/components';

import { CoverageIcon } from '@jutro/icons';

import { useTranslator } from '@jutro/locale';
import React from 'react';

import messages from './GlassWindshieldCard.messages';
import styles from './GlassWindshieldCard.module.scss';

export const GlassWindshieldCard = (): JSX.Element => {
    const translator = useTranslator();

    const handleRepairRequest = (): void => {
        console.log('Repair Request clicked');
    };

    return (
        <Card
            isPanel
            fullWidth
            className={styles.card}
        >
            <div className={styles.header}>
                <div className={styles.title}>
                    {translator(messages.title)}
                </div>

                <div className={styles.badge}>
                    {translator(messages.badge)}
                </div>
            </div>

            <div className={styles.description}>
                {translator(messages.description)}
            </div>

            <div className={styles.billing}>
                <CoverageIcon className={styles.billingIcon} />

                <div className={styles.billingText}>
                    {translator(messages.billing)}
                </div>
            </div>

            <div className={styles.buttonWrapper}>
                <Button
                    label={translator(messages.button)}
                    variant="secondary"
                    fullWidth
                    className={styles.button}
                    onClick={handleRepairRequest}
                />
            </div>
        </Card>
    );
};