import { Card } from '@jutro/components';
import { useTranslator } from '@jutro/locale';
import React from 'react';
import { Button } from '@jutro/components';
import messages from './SelectedContextCard.messages';
import styles from './SelectedContextCard.module.scss';

export const SelectedContextCard = (): JSX.Element => {
    const translator = useTranslator();

    return (
        <Card fullWidth
            isPanel
            className={styles.card}
        >
            <div className={styles.content}>
                <div className={styles.label}>
                    {translator(messages.label)}
                </div>

                <div className={styles.value}>
                    {translator(messages.value)}
                </div>

                <Button
                    className={styles.changeButton}
                    variant="tertiary"
                    label={translator(messages.change)}
                />
            </div>
        </Card>
    );
};