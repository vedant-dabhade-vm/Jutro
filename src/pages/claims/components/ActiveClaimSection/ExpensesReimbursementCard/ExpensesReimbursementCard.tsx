import React from 'react';

import {
    Button,
    Card,
} from '@jutro/components';

import { useTranslator } from '@jutro/locale';

import messages from './ExpensesReimbursementCard.messages';
import styles from './ExpensesReimbursementCard.module.scss';

export const ExpensesReimbursementCard = (): JSX.Element => {
    const translator = useTranslator();

    return (
        <Card fullWidth
            isPanel
            className={styles.card}
        >
            <div className={styles.title}>
                {translator(messages.title)}
            </div>

            <div className={styles.topRow}>
                <div className={styles.status}>
                    Status: Approved
                </div>

                <div className={styles.amount}>
                    $330.00
                </div>
            </div>

            <div className={styles.progress}>
                <div className={styles.fill} />
            </div>

            <div className={styles.text}>
                75% Expenses Reimbursed
            </div>

            <Button
                label={translator(messages.button)}
                variant="primary"
                fullWidth
                className={styles.button}
            />
        </Card>
    );
};