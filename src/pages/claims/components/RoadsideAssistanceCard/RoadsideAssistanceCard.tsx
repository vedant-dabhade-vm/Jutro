import {
    Button,
    Card,
} from '@jutro/components';

import {
    LocalShippingIcon,
    PlaceIcon,
    PhoneIcon,
} from '@jutro/icons';

import { useTranslator } from '@jutro/locale';
import React from 'react';

import messages from './RoadsideAssistanceCard.messages';
import styles from './RoadsideAssistanceCard.module.scss';

export const RoadsideAssistanceCard = (): JSX.Element => {
    const translator = useTranslator();

    return (
        <Card
            isPanel
            fullWidth
            className={styles.card}
        >
            <div className={styles.header}>
                <div className={styles.titleWrapper}>
                    <LocalShippingIcon className={styles.headerIcon} />

                    <div className={styles.title}>
                        {translator(messages.title)}
                    </div>
                </div>

                <div className={styles.badge}>
                    {translator(messages.activeRequest)}
                </div>
            </div>

            <div className={styles.content}>
                <div className={styles.mapSection}>
                    <div className={styles.locationCard}>
                        {translator(messages.location)}
                    </div>

                    <PlaceIcon className={styles.locationIcon} />

                    <div className={styles.truckCard}>
                        <div className={styles.truckIconWrapper}>
                            <LocalShippingIcon
                                className={styles.truckIcon}
                            />
                        </div>

                        <div>
                            <div className={styles.truckTitle}>
                                {translator(messages.arrival)}
                            </div>

                            <div className={styles.truckSubtext}>
                                {translator(messages.tracking)}
                            </div>
                        </div>
                    </div>
                </div>

                <div className={styles.providerSection}>
                    <div className={styles.providerLabel}>
                        {translator(messages.provider)}
                    </div>

                    <div className={styles.providerCard}>
                        <div className={styles.providerAvatar}>
                            S
                        </div>

                        <div>
                            <div className={styles.providerName}>
                                {translator(messages.providerName)}
                            </div>

                            <div className={styles.partnerText}>
                                {translator(messages.partner)}
                            </div>
                        </div>
                    </div>

                    <div className={styles.details}>
                        <div className={styles.detailRow}>
                            <span className={styles.detailLabel}>
                                {translator(messages.driver)}
                            </span>

                            <span className={styles.detailValue}>
                                {translator(messages.driverValue)}
                            </span>
                        </div>

                        <div className={styles.detailRow}>
                            <span className={styles.detailLabel}>
                                {translator(messages.vehicle)}
                            </span>

                            <span className={styles.detailValue}>
                                {translator(messages.vehicleValue)}
                            </span>
                        </div>

                        <div className={styles.detailRow}>
                            <span className={styles.detailLabel}>
                                {translator(messages.plate)}
                            </span>

                            <span className={styles.detailValue}>
                                {translator(messages.plateValue)}
                            </span>
                        </div>
                    </div>

                    <Button
                        label={translator(messages.callDriver)}
                        icon={PhoneIcon}
                        variant="primary"
                        fullWidth
                        className={styles.callButton}
                    />

                    <Button
                        label={translator(messages.cancelRequest)}
                        variant="secondary"
                        fullWidth
                        className={styles.cancelButton}
                    />
                </div>
            </div>
        </Card>
    );
};