import React, { useState } from 'react';

import { Card } from '@jutro/components';
import { Switch } from '@jutro/components/new';
import { useTranslator } from '@jutro/locale';
import { CheckCircleOutlineIcon, MailIcon } from '@jutro/icons';
import messages from './PaperlessEnrollmentCard.messages';
import styles from './PaperlessEnrollmentCard.module.scss';

export const PaperlessEnrollmentCard = (): JSX.Element => {
    const translator = useTranslator();

    const [paperless, setPaperless] = useState(true);

    const [email, setEmail] = useState(true);

    const [sms, setSms] = useState(false);

    const [documents, setDocuments] = useState(true);

    const isPaperlessEnabled = paperless;

    return (
        <Card isPanel fullWidth className={styles.paperlessCard}>
            <div className={styles.paperlessHeader}>
                <div className={styles.paperlessTitleWrap}>
                    <div className={styles.paperlessIconBox}>
                        <MailIcon />
                    </div>

                    <h3 className={styles.paperlessTitle}>
                        {translator(messages.title)}
                    </h3>
                </div>

                <div className={styles.mainToggle}>
                    <Switch
                        checked={paperless}
                        hideLabel
                        label={messages.title}
                        onChange={(event, value) => setPaperless(value)}
                    />
                </div>
            </div>

            <div className={styles.paperlessBody}>
                <p>{translator(messages.description)}</p>
                <p>{translator(messages.subDescription)}</p>
            </div>

            <div className={styles.successBox}>
                <CheckCircleOutlineIcon />
                <span>{translator(messages.status)}</span>
            </div>

            {isPaperlessEnabled && (
                <div className={styles.preferenceGrid}>
                    <div className={styles.preferenceItem}>
                        <Switch
                            checked={email}
                            hideLabel
                            label={messages.email}
                            onChange={(event, value) => setEmail(value)}
                        />

                        <span>{translator(messages.email)}</span>
                    </div>

                    <div className={styles.preferenceItem}>
                        <Switch
                            checked={sms}
                            hideLabel
                            label={messages.sms}
                            onChange={(event, value) => setSms(value)}
                        />

                        <span>{translator(messages.sms)}</span>
                    </div>

                    <div className={styles.preferenceItem}>
                        <Switch
                            checked={documents}
                            hideLabel
                            label={messages.documents}
                            onChange={(event, value) => setDocuments(value)}
                        />

                        <span>{translator(messages.documents)}</span>
                    </div>
                </div>
            )}
        </Card>
    );
};
