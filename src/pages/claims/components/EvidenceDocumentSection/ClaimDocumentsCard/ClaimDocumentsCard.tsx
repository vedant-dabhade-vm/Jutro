import React from 'react';

import {
    Button,
    Card,
} from '@jutro/components';

import {
    CloudUploadIcon,
    DescriptionIcon,
} from '@jutro/icons';

import { useTranslator } from '@jutro/locale';

import messages from './ClaimDocumentsCard.messages';

import styles from './ClaimDocumentsCard.module.scss';

export const ClaimDocumentsCard = (): JSX.Element => {
    const translator = useTranslator();

    return (
        <Card
            isPanel
            className={styles.card}
        >
            <div className={styles.header}>
                <div>
                    <div className={styles.title}>
                        {translator(messages.title)}
                    </div>

                    <div className={styles.subTitle}>
                        {translator(messages.subTitle)}
                    </div>
                </div>

                <Button
                    className={styles.uploadButton}
                    variant="secondary"
                    label=""
                    icon={CloudUploadIcon}
                    hideLabel
                />
            </div>

            <div className={styles.divider} />

            <div className={styles.emptyState}>
                <DescriptionIcon className={styles.documentIcon} />

                <div className={styles.emptyText}>
                    {translator(messages.empty)}
                </div>
            </div>
        </Card>
    );
};