import React from 'react';

import {
    Button,
    Card,
} from '@jutro/components';

import {
    CloudUploadIcon,
    PhotoCameraIcon,
} from '@jutro/icons';

import { useTranslator } from '@jutro/locale';

import messages from './EvidenceVaultCard.messages';

import styles from './EvidenceVaultCard.module.scss';

export const EvidenceVaultCard = (): JSX.Element => {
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
                    icon={CloudUploadIcon}
                    hideLabel
                    label=''
                />
            </div>

            <div className={styles.divider} />

            <div className={styles.uploadBox}>
                <PhotoCameraIcon className={styles.cameraIcon} />

                <div className={styles.uploadText}>
                    {translator(messages.upload)}
                </div>
            </div>
        </Card>
    );
};