import { Card } from '@jutro/components';
import { TranslateIcon } from '@jutro/icons';
import { useTranslator } from '@jutro/locale';
import React from 'react';

import messages from './MultilingualSupportCard.messages';
import styles from './MultilingualSupportCard.module.scss';

export const MultilingualSupportCard = (): JSX.Element => {
    const translator = useTranslator();

    return (
        <Card
            isPanel
            fullWidth
            className={styles.card}
        >
            <div className={styles.contentWrapper}>
                <div className={styles.iconContainer}>
                    <TranslateIcon className={styles.icon} />
                </div>

                <div className={styles.content}>
                    <div className={styles.title}>
                        {translator(messages.multilingualSupportTitle)}
                    </div>

                    <div className={styles.description}>
                        {translator(
                            messages.multilingualSupportDescription
                        )}
                    </div>
                </div>
            </div>
        </Card>
    );
};