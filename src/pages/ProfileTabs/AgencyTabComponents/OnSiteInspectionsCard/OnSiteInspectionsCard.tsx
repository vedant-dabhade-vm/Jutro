import { Card } from '@jutro/components';
import { LocalShippingIcon } from '@jutro/icons';
import { useTranslator } from '@jutro/locale';
import React from 'react';

import messages from './OnSiteInspectionsCard.messages';
import styles from './OnSiteInspectionsCard.module.scss';

export const OnSiteInspectionsCard = (): JSX.Element => {
    const translator = useTranslator();

    return (
        <Card
            isPanel
            fullWidth
            className={styles.card}
        >
            <div className={styles.contentWrapper}>
                <div className={styles.iconContainer}>
                    <LocalShippingIcon className={styles.icon} />
                </div>

                <div className={styles.content}>
                    <div className={styles.title}>
                        {translator(messages.onSiteInspectionsTitle)}
                    </div>

                    <div className={styles.description}>
                        {translator(
                            messages.onSiteInspectionsDescription
                        )}
                    </div>
                </div>
            </div>
        </Card>
    );
};