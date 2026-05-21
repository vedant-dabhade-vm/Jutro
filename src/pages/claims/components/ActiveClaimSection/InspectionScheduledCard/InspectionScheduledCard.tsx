import React from 'react';

import {
    Button,
    Card,
} from '@jutro/components';

import { CalendarTodayIcon } from '@jutro/icons';

import { useTranslator } from '@jutro/locale';

import messages from './InspectionScheduledCard.messages';
import styles from './InspectionScheduledCard.module.scss';

export const InspectionScheduledCard = (): JSX.Element => {
    const translator = useTranslator();

    return (
        <Card fullWidth
            isPanel
            className={styles.card}
        >
            <div className={styles.header}>
                <CalendarTodayIcon className={styles.icon} />

                <div className={styles.title}>
                    {translator(messages.title)}
                </div>
            </div>

            <div className={styles.row}>
                <div className={styles.label}>Date & Time</div>

                <div className={styles.value}>May 02, 10:30 AM</div>
            </div>

            <div className={styles.row}>
                <div className={styles.label}>Location</div>

                <div className={styles.value}>
                    Service King, Oakland
                </div>
            </div>

            <Button
                label={translator(messages.button)}
                variant="secondary"
                fullWidth
                className={styles.button}
            />
        </Card>
    );
};