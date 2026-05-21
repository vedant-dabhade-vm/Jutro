import { Card } from '@jutro/components';
import { WarningIcon } from '@jutro/icons';
import { useTranslator } from '@jutro/locale';
import React from 'react';
import { Button } from '@jutro/components';
import messages from './AttentionRequiredCard.messages';
import styles from './AttentionRequiredCard.module.scss';

export const AttentionRequiredCard = (): JSX.Element => {
    const translator = useTranslator();

    return (
        <Card
            isPanel
            className={styles.card}
        >
            <div className={styles.container}>
                <div className={styles.leftSection}>
                    <div className={styles.iconWrapper}>
                        <WarningIcon className={styles.icon} />
                    </div>

                    <div>
                        <div className={styles.title}>
                            {translator(messages.title)}
                        </div>

                        <div className={styles.description}>
                            {translator(messages.description)}
                        </div>
                    </div>
                </div>

                <Button  className={styles.action} label={translator(messages.button)
                } />
            </div>
        </Card>
    );
};