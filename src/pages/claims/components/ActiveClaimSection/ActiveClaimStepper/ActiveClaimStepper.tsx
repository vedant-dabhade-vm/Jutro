import React from 'react';

import {
    CheckCircleOutlineIcon,
    DescriptionIcon,
    ReviewIcon,
    SearchIcon,
} from '@jutro/icons';

import { useTranslator } from '@jutro/locale';

import messages from './ActiveClaimStepper.messages';
import styles from './ActiveClaimStepper.module.scss';

export const ActiveClaimStepper = (): JSX.Element => {
    const translator = useTranslator();

    return (
        <div className={styles.stepper}>
            <div className={styles.step}>
                <div className={styles.circle}>
                    <DescriptionIcon className={styles.icon} />
                </div>

                <div className={styles.stepTitle}>
                    {translator(messages.reported)}
                </div>

                <div className={styles.stepDate}>May 05</div>
            </div>

            <div className={styles.lineActive} />

            <div className={styles.step}>
                <div className={styles.circle}>
                    <SearchIcon className={styles.icon} />
                </div>

                <div className={styles.stepTitle}>
                    {translator(messages.assessed)}
                </div>

                <div className={styles.stepDate}>May 12</div>
            </div>

            <div className={styles.lineActive} />

            <div className={styles.step}>
                <div className={styles.activeCircle}>
                    <ReviewIcon className={styles.activeIcon} />
                </div>

                <div className={styles.activeStepTitle}>
                    {translator(messages.inReview)}
                </div>

                <div className={styles.stepDate}>
                    {translator(messages.pending)}
                </div>
            </div>

            <div className={styles.lineInactive} />

            <div className={styles.step}>
                <div className={styles.circle}>
                    <CheckCircleOutlineIcon
                        className={styles.icon}
                    />
                </div>

                <div className={styles.inactiveTitle}>
                    {translator(messages.paidOut)}
                </div>
            </div>
        </div>
    );
};