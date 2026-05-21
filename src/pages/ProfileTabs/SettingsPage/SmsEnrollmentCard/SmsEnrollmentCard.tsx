import React, { useState } from 'react';
import { Card } from '@jutro/components';
import { Switch } from '@jutro/components/new';
import { SettingsIcon } from '@jutro/icons';
import { useTranslator } from '@jutro/locale';
import messages from './SmsEnrollmentCard.messages';
import styles from './SmsEnrollmentCard.module.scss';


export const SmsEnrollmentCard = (): JSX.Element => {
    const translator = useTranslator();

    const [enabled, setEnabled] = useState(true);

    return (
        <Card isPanel fullWidth className={styles.smsCard}>
            <div className={styles.smsHeader}>
                <h3 className={styles.smsTitle}>
                    {translator(messages.title)}
                </h3>

                <SettingsIcon className={styles.settingsIcon} />
            </div>

            <div className={styles.smsContent}>
                <div className={styles.switchWrapper}>
                    <Switch
                        checked={enabled}
                        hideLabel
                        label={messages.enable}
                        onChange={(event, value) => setEnabled(value)}
                    />
                </div>

                <span className={styles.smsLabel}>
                    {translator(messages.enable)}
                </span>
            </div>
        </Card>
    );
};
