import { Button } from '@jutro/components';
import React, { useState } from 'react';
import { AccountSecurityCard } from '../ProfileTabs/SettingsPage/AccountSecurityCard/AccountSecurityCard';
import { DisplayCard } from '../ProfileTabs/SettingsPage/DisplayCard/DisplayCard';
import { NotificationPreferencesCard } from '../ProfileTabs/SettingsPage/NotificationPreferencesCard/NotificationPreferencesCard';
import { PaperlessEnrollmentCard } from '../ProfileTabs/SettingsPage/PaperlessEnrollmentCard/PaperlessEnrollmentCard';
import { SmsEnrollmentCard } from '../ProfileTabs/SettingsPage/SmsEnrollmentCard/SmsEnrollmentCard';

import styles from './SettingTab.module.scss';

const SettingsTab = (): JSX.Element => {
    const [message, setMessage] = useState('');

    return (
        <section className={styles.settingsTabPage}>
            <div className={styles.settingsGrid}>
                <div className={styles.settingsLeftColumn}>
                    <PaperlessEnrollmentCard />

                    <NotificationPreferencesCard />
                </div>

                <div className={styles.settingsRightColumn}>
                    <DisplayCard />

                    <AccountSecurityCard />

                    <SmsEnrollmentCard />
                </div>
            </div>

            <div className={styles.settingsFooter}>
                <Button
                    variant="secondary"
                    size="medium"
                    label={{
                        id: 'settings.actions.discard',
                        defaultMessage: 'Discard Changes',
                    }}
                    onClick={() => {
                        setMessage('Changes discarded successfully');
                    }}
                />

                <Button
                    variant="primary"
                    size="medium"
                    label={{
                        id: 'settings.actions.save',
                        defaultMessage: 'Save Preferences',
                    }}
                    onClick={() => {
                        setMessage('Preferences saved successfully');
                    }}
                />
            </div>

            {message && <p className={styles.successMessage}>{message}</p>}
        </section>
    );
};

export default SettingsTab;
