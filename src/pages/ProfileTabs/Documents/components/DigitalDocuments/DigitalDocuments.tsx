import React from 'react';
import { Button, Card } from '@jutro/components';
import { useTranslator } from '@jutro/locale';
import {
    DescriptionIcon,
    FileDownloadIcon,
    FilterListIcon,
    TuneIcon,
    VisibilityIcon,
} from '@jutro/icons';
import messages from './DigitalDocuments.messages';
import styles from './DigitalDocuments.module.scss';

const documents = [
    {
        id: 'homeowners',
        title: 'Homeowners Bill April 2026',
        type: 'Bill',
        size: '180 KB',
        modified: 'Modified 2026-04-10',
        fileUrl: '/sample-documents/homeowners-bill-april-2025.pdf',
        icon: DescriptionIcon,
    },
    {
        id: 'auto',
        title: 'Auto Policy Declaration Page',
        type: 'Policy Document',
        size: '245 KB',
        modified: 'Modified 2026-03-01',
        fileUrl: '/sample-documents/homeowners-bill-april-2025.pdf',
        icon: DescriptionIcon,
    },
    {
        id: 'endorsement',
        title: 'Endorsement Notice',
        type: 'Endorsement',
        size: '96 KB',
        modified: 'Modified 2026-02-18',
        fileUrl: '/sample-documents/homeowners-bill-april-2025.pdf',
        icon: DescriptionIcon,
    },
    {
        id: 'insurance',
        title: 'Proof of Insurance Card - Digital Copy',
        type: 'Card',
        size: '512 KB',
        modified: 'Modified 2026-01-15',
        fileUrl: '/sample-documents/homeowners-bill-april-2025.pdf',
        icon: DescriptionIcon,
    },
];

export const DigitalDocuments = (): JSX.Element => {
    const translator = useTranslator();

    const handleView = (fileUrl: string): void => {
        window.open(fileUrl, '_blank', 'noopener,noreferrer');
    };

    const handleDownload = (fileUrl: string, fileName: string): void => {
        const link = document.createElement('a');

        link.href = fileUrl;
        link.download = fileName;
        link.click();
    };

    return (
        <Card isPanel fullWidth className={styles.digitalCard}>
            <div className={styles.digitalHeader}>
                <h2>{translator(messages.title)}</h2>

                <div className={styles.headerActions}>
                    <Button
                        variant="secondary"
                        size="small"
                        icon={FilterListIcon}
                        label={messages.filter}
                        className={styles.actionButton}
                    />

                    <Button
                        variant="secondary"
                        size="small"
                        icon={TuneIcon}
                        label={messages.sort}
                        className={styles.actionButton}
                    />
                </div>
            </div>

            <div className={styles.documentList}>
                {documents.map(document => {
                    const Icon = document.icon;

                    return (
                        <div key={document.id} className={styles.documentRow}>
                            <div className={styles.documentInfo}>
                                <div className={styles.documentIcon}>
                                    <Icon />
                                </div>

                                <div>
                                    <h3>{document.title}</h3>

                                    <p>
                                        {document.type}

                                        {' • '}

                                        {document.size}
                                    </p>
                                </div>
                            </div>

                            <span className={styles.modifiedText}>
                                {document.modified}
                            </span>

                            <div className={styles.rowActions}>
                                <Button
                                    variant="tertiary"
                                    size="small"
                                    icon={VisibilityIcon}
                                    label={messages.view}
                                    className={styles.linkButton}
                                    onClick={() => handleView(document.fileUrl)}
                                />

                                <Button
                                    variant="tertiary"
                                    size="small"
                                    icon={FileDownloadIcon}
                                    label={messages.download}
                                    className={styles.linkButton}
                                    onClick={() =>
                                        handleDownload(
                                            document.fileUrl,
                                            `${document.id}.pdf`
                                        )
                                    }
                                />
                            </div>
                        </div>
                    );
                })}
            </div>

            <Button
                variant="tertiary"
                size="medium"
                label={messages.archived}
                className={styles.archiveButton}
            />
        </Card>
    );
};
