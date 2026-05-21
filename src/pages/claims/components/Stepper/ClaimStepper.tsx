import { useTranslator } from '@jutro/locale';
import React from 'react';

import messages from './ClaimStepper.messages';
import styles from './ClaimStepper.module.scss';

export const ClaimStepper = (): JSX.Element => {
    const translator = useTranslator();

    return (
        <div className={styles.stepper}>
            <div className={styles.step}>
                <div
                    className={`${styles.circle} ${styles.active}`}
                >
                    1
                </div>

                <div className={styles.activeLabel}>
                    {translator(messages.step1)}
                </div>
            </div>

            <div className={styles.line} />

            <div className={styles.step}>
                <div className={styles.circle}>2</div>

                <div className={styles.label}>
                    {translator(messages.step2)}
                </div>
            </div>

            <div className={styles.line} />

            <div className={styles.step}>
                <div className={styles.circle}>3</div>

                <div className={styles.label}>
                    {translator(messages.step3)}
                </div>
            </div>

            <div className={styles.line} />

            <div className={styles.step}>
                <div className={styles.circle}>4</div>

                <div className={styles.label}>
                    {translator(messages.step4)}
                </div>
            </div>
        </div>
    );
};