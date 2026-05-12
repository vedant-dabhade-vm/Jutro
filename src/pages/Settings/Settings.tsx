import { Flex } from '@jutro/layout';
import { useTranslator } from '@jutro/locale';
import React from 'react';
import { AboutSettingsCard } from './components/AboutSettingsCard/AboutSettingsCard';
import { GlobalizationSettingsCard } from './components/GlobalizationSettingsCard/GlobalizationSettingsCard';
import { NavigationSettingsCard } from './components/NavigationSettingsCard/NavigationSettingsCard';
import { ThemeSettingsCard } from './components/ThemeSettingsCard/ThemeSettingsCard';
import messages from './Settings.messages';
import styles from './Settings.module.scss';

export const Settings = (): JSX.Element => {
    const translator = useTranslator();

    return (
        <div className={styles.settingsContainer}>
            <h1>{translator(messages.settings)}</h1>
            <Flex direction="column" className={styles.flexContainer}>
                <GlobalizationSettingsCard />
                <ThemeSettingsCard />
                <NavigationSettingsCard />
                <AboutSettingsCard />
            </Flex>
        </div>
    );
};
