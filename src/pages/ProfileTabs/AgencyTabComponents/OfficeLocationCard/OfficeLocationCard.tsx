import { Button, Card } from '@jutro/components';
import { PlaceIcon } from '@jutro/icons';
import { useTranslator } from '@jutro/locale';
import React from 'react';

import messages from './OfficeLocationCard.messages';
import styles from './OfficeLocationCard.module.scss';

export const OfficeLocationCard = (): JSX.Element => {
    const translator = useTranslator();

 

    return (
        <Card
            isPanel
            fullWidth
            className={styles.card}
        >
            <div className={styles.header}>
                <div className={styles.headerContent}>
                    <div className={styles.title}>
                        {translator(messages.officeTitle)}
                    </div>

                    <div className={styles.subtitle}>
                        {translator(messages.officeSubtitle)}
                    </div>
                </div>

                <div className={styles.statusBadge}>
                    {translator(messages.openNow)}
                </div>
            </div>

            <div className={styles.locationContainer}>
                <div className={styles.locationInfo}>
                    <PlaceIcon className={styles.pinIcon} />

                    <div className={styles.locationText}>
                        <div className={styles.buildingName}>
                            {translator(messages.buildingName)}
                        </div>

                        <div className={styles.address}>
                            {translator(messages.officeAddress)}
                        </div>
                    </div>
                </div>

                <Button
                    className={styles.directionButton}
                    label={translator(messages.getDirections)}
                    variant="secondary"
                 
                />
            </div>
        </Card>
    );
};