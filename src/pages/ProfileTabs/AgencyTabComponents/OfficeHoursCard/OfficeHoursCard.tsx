import { Card } from '@jutro/components';
import { useTranslator } from '@jutro/locale';
import React from 'react';

import messages from './OfficeHoursCard.messages';
import styles from './OfficeHoursCard.module.scss';

export const OfficeHoursCard = (): JSX.Element => {
    const translator = useTranslator();

    return (
        <Card
            isPanel
            fullWidth
            className={styles.card}
        >
            <div className={styles.title}>
                {translator(messages.officeHoursTitle)}
            </div>

            <div className={styles.schedule}>
                <div className={styles.row}>
                    <div className={styles.day}>
                        {translator(messages.weekdayLabel)}
                    </div>

                    <div className={styles.time}>
                        {translator(messages.weekdayTime)}
                    </div>
                </div>

                <div className={styles.row}>
                    <div className={styles.day}>
                        {translator(messages.saturdayLabel)}
                    </div>

                    <div className={styles.time}>
                        {translator(messages.saturdayTime)}
                    </div>
                </div>

                <div className={styles.row}>
                    <div className={styles.day}>
                        {translator(messages.sundayLabel)}
                    </div>

                    <div className={styles.closed}>
                        {translator(messages.closedLabel)}
                    </div>
                </div>
            </div>
        </Card>
    );
};