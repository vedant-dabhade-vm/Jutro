import { Card, Button } from '@jutro/components';
import { FileDownloadIcon, HomeIcon } from '@jutro/icons';
import { useTranslator } from '@jutro/locale';

import React from 'react';
import type { HomeownersPolicy } from '../../../Interfaces/homeownersInterfaces';
import styles from '../DigitalIdCard.module.scss';
import messages from '../DigitalIdCard.messages';

interface Props {
    policy: HomeownersPolicy;
}

export const HomeownersDigitalIdCard = ({ policy }: Props): JSX.Element => {
    const translator = useTranslator();

    return (
        <Card>
            <div className={styles.digitalIdCardContent}>
                <div className={styles.digitalIdCardHeader}>
                    <h3>{translator(messages.digitalIdCard)}</h3>
                    <Button
                        variant="tertiary"
                        label={translator(messages.savePdf)}
                        icon={FileDownloadIcon}
                        onClick={() => {}}
                    />
                </div>

                <div className={styles.digitalIdCardBodyWrapper}>
                    <div className={styles.digitalIdCardBody}>
                        {/* Top Row */}
                        <div className={styles.digitalIdCardTop}>
                            <div className={styles.idCardText}>
                                <h3>
                                    {translator(messages.homeownersInsuraceId)}
                                </h3>
                            </div>

                            {/* Optional icon/logo */}
                            <div>
                                <HomeIcon />
                            </div>
                        </div>

                        {/* Divider */}
                        <div className={styles.digitalIdCardDivider} />

                        {/* Details */}
                        <div className={styles.digitalIdCardDetails}>
                            <div className={styles.idCardText}>
                                <h4>{translator(messages.policyHolder)}</h4>
                                <p>{policy.policyHolder}</p>
                            </div>

                            <div className={styles.idCardText}>
                                <h4>{translator(messages.policyNumber)}</h4>
                                <p>{policy.policyNumber}</p>
                            </div>

                            <div className={styles.idCardText}>
                                <h4>{translator(messages.propertyAddress)}</h4>
                                <p>
                                    {policy.property.address.street}
                                    {', '}
                                    {policy.property.address.city}
                                    {', '}
                                    {policy.property.address.state}
                                    {', '}
                                    {policy.property.address.zipCode}
                                </p>
                            </div>

                            <div className={styles.idCardText}>
                                <h4>{translator(messages.valid)}</h4>
                                <p>
                                    {policy.startDate} {' - '} {policy.endDate}
                                </p>
                            </div>
                        </div>
                    </div>

                    <Button
                        variant="secondary"
                        label={translator(messages.addToAppleWallet)}
                        className={styles.digitalIdCardWallet}
                    />
                </div>
            </div>
        </Card>
    );
};
