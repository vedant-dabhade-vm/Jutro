import { useTranslator } from '@jutro/locale';
import React from 'react';

import messages from './WelcomeHeader.messages';
import styles from './WelcomeHeader.module.scss';

export const WelcomeHeader = (): JSX.Element => {
    const translator = useTranslator();

    return (
        <div>
            <div className={styles.greeting}>
                {translator(messages.greeting)}
            </div>

            <div className={styles.subText}>
                {translator(messages.subText)}
            </div>
        </div>
    );
};