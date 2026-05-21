import React, { useState } from 'react';
import { Button, Card, GlobalizationChooser } from '@jutro/components';
import { useLanguage, useTranslator } from '@jutro/locale';
import { Brightness1Icon, StarIcon, TonalityIcon } from '@jutro/icons';
import messages from './DisplayCard.messages';
import styles from './DisplayCard.module.scss';

export const DisplayCard = (): JSX.Element => {
    const translator = useTranslator();
    const languageContext = useLanguage();
    const [theme, setTheme] = useState<'light' | 'dark'>('dark');

    return (
        <Card isPanel fullWidth className={styles.displayCard}>
            <div className={styles.displayHeader}>
                <TonalityIcon className={styles.displayIcon} />

                <h3 className={styles.displayTitle}>
                    {translator(messages.title)}
                </h3>
            </div>

            <div className={styles.languageSection}>
                <p className={styles.languageLabel}>
                    {translator(messages.language)}
                </p>

                <GlobalizationChooser
                    showLocaleSelect={false}
                    languageValue={languageContext.language}
                    onLanguageValueChange={() => {}}
                />
            </div>

            <div className={styles.themeSection}>
                <p className={styles.themeLabel}>
                    {translator(messages.theme)}
                </p>

                <div className={styles.themeGrid}>
                    <Button
                        variant="tertiary"
                        label={translator(messages.light)}
                        icon={Brightness1Icon}
                        className={`${styles.themeBtn} ${
                            theme === 'light' ? styles.activeTheme : ''
                        }`}
                        onClick={() => setTheme('light')}
                    />

                    <Button
                        variant="tertiary"
                        label={translator(messages.dark)}
                        icon={StarIcon}
                        className={`${styles.themeBtn} ${
                            theme === 'dark' ? styles.activeTheme : ''
                        }`}
                        onClick={() => setTheme('dark')}
                    />
                </div>
            </div>
        </Card>
    );
};
