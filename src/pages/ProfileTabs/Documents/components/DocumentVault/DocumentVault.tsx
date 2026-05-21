import React from 'react';
import { Button, Card } from '@jutro/components';
import { useTranslator } from '@jutro/locale';
import { ChevronRightIcon, FileUploadIcon, HomeIcon, LockIcon, PersonIcon } from '@jutro/icons';
import messages from './DocumentVault.messages';
import styles from './DocumentVault.module.scss';


const categories = [
    {
        id: 'idProofs',
        title: messages.idProofs,
        description: messages.idProofsDesc,
        icon: PersonIcon,
        tone: 'blue',
    },
    {
        id: 'propertyDeeds',
        title: messages.propertyDeeds,
        description: messages.propertyDeedsDesc,
        icon: HomeIcon,
        tone: 'green',
    },
    {
        id: 'healthRecords',
        title: messages.healthRecords,
        description: messages.healthRecordsDesc,
        icon: PersonIcon,
        tone: 'red',
    },
];

export const DocumentVault = (): JSX.Element => {
    const translator = useTranslator();

    return (
        <section className={styles.vaultSection}>
            <div className={styles.vaultHeader}>
                <div>
                    <h2>{translator(messages.title)}</h2>

                    <p>{translator(messages.subtitle)}</p>
                </div>

                <Button
                    className={styles.uploadButton}
                    variant="primary"
                    size="medium"
                    icon={FileUploadIcon}
                    label={messages.uploadNew}
                />
            </div>

            <div className={styles.secureTitle}>
                <LockIcon/> 

                <span>{translator(messages.secureVault)}</span>
            </div>

            <div className={styles.categoryGrid}>
                {categories.map(category => {
                    const Icon = category.icon;

                    return (
                        <Card
                            isPanel
                            fullWidth
                            key={category.id}
                            className={styles.categoryCard}
                        >
                            <div
                                className={`${styles.iconBox} ${
                                    styles[category.tone]
                                }`}
                            >
                                <Icon />
                            </div>

                            <h3>{translator(category.title)}</h3>

                            <p>{translator(category.description)}</p>

                            <div className={styles.cardFooter}>
                                <span>{translator(messages.filesCount)}</span>

                                <ChevronRightIcon
                                    className={`${styles.chevron} ${
                                        styles[category.tone]
                                    }`}
                                />
                            </div>
                        </Card>
                    );
                })}
            </div>
        </section>
    );
};
