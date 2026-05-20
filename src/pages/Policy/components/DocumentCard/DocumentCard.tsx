import { Card } from '@jutro/components';
import { FileDownloadIcon } from '@jutro/icons';

import React from 'react';

import styles from './DocumentCard.module.scss';

interface Props {
    title: string;
    description: string;
    fileMeta: string;
    icon: React.ReactNode;
    onDownload?: () => void;
}

export const DocumentCard = ({
    title,
    description,
    fileMeta,
    icon,
    onDownload,
}: Props): JSX.Element => (
    <Card>
        <div className={styles.documentCardContent}>
            {/* Header (grid for correct alignment) */}
            <div className={styles.documentCardHeader}>
                <div className={styles.documentCardHeaderLeft}>
                    {/* Icon */}
                    <div className={styles.documentCardIcon}>{icon}</div>

                    {/* Title */}
                    <h3>{title}</h3>
                </div>
            </div>

            {/* Description (starts under icon) */}
            <div className={styles.documentCardBody}>
                <h4 className={styles.documentCardDescription}>
                    {description}
                </h4>

                {/* Footer */}
                <div className={styles.documentCardFooter}>
                    <p>{fileMeta}</p>

                    <FileDownloadIcon
                        aria-label="Download"
                        className={styles.documentCardDownload}
                        onClick={onDownload}
                    />
                </div>
            </div>
        </div>
    </Card>
);
