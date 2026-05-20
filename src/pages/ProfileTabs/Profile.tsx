import React from 'react';

import { ProfileTabs } from '../ProfileTabs';

import styles from './Settings.module.scss';

export const Settings = (): JSX.Element => (
    <div className={styles.settingsContainer}>
        <ProfileTabs />
    </div>
);