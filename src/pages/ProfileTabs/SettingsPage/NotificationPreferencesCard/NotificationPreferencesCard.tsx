import React, { useState } from 'react';
import { Card, Checkbox } from '@jutro/components';
import { useTranslator } from '@jutro/locale';
import {AssignmentIcon,CoverageIcon,LockIcon,SettingsIcon,} from '@jutro/icons';
import messages from './NotificationPreferencesCard.messages';
import styles from './NotificationPreferencesCard.module.scss';

const rows = [
    {
        id: 'policy',
        title: messages.policyTitle,
        desc: messages.policyDesc,
        icon: CoverageIcon,
    },
    {
        id: 'claims',
        title: messages.claimsTitle,
        desc: messages.claimsDesc,
        icon: AssignmentIcon,
    },
    {
        id: 'security',
        title: messages.securityTitle,
        desc: messages.securityDesc,
        icon: LockIcon,
    },
];

export const NotificationPreferencesCard = (): JSX.Element => {
    const translator = useTranslator();

    const [preferences, setPreferences] = useState({
        policyEmail: true,
        policySms: true,
        claimsEmail: true,
        claimsSms: true,
        securityEmail: true,
        securitySms: true,
    });

    const handleChange = (
        key: keyof typeof preferences,
        checked: boolean
    ): void => {
        setPreferences(prev => ({
            ...prev,
            [key]: checked,
        }));
    };

    return (
        <Card isPanel fullWidth className={styles.notificationCard}>
            <div className={styles.notificationHeader}>
                <div>
                    <h3 className={styles.cardTitle}>
                        {translator(messages.title)}
                    </h3>

                    <p className={styles.cardSubtitle}>
                        {translator(messages.subtitle)}
                    </p>
                </div>

                <SettingsIcon className={styles.settingsIcon} />
            </div>

            {rows.map(row => {
                const Icon = row.icon;
                const emailKey = `${row.id}Email` as keyof typeof preferences;
                const smsKey = `${row.id}Sms` as keyof typeof preferences;

                return (
                    <div key={row.id} className={styles.notificationRow}>
                        <div className={styles.notificationInfo}>
                            <Icon className={styles.notificationIcon} />

                            <div>
                                <h4>{translator(row.title)}</h4>
                                <p>{translator(row.desc)}</p>
                            </div>
                        </div>

                        <div className={styles.notificationActions}>
                            <Checkbox
                                id={`${row.id}Email`}
                                label={messages.email}
                                checked={preferences[emailKey]}
                                onChange={(
                                    event: React.ChangeEvent<HTMLInputElement>
                                ) =>
                                    handleChange(emailKey, event.target.checked)
                                }
                            />

                            <Checkbox
                                id={`${row.id}Sms`}
                                label={messages.sms}
                                checked={preferences[smsKey]}
                                onChange={(
                                    event: React.ChangeEvent<HTMLInputElement>
                                ) => handleChange(smsKey, event.target.checked)}
                            />
                        </div>
                    </div>
                );
            })}
        </Card>
    );
};
