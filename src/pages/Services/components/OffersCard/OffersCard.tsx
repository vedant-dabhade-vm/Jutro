import React from 'react';

import { Card, Icon } from '@jutro/components';

import messages from './OffersCard.messages';
import styles from './OffersCard.module.scss';

const offers = [
    {
        title: 'Glass Coverage',
        subtitle: 'Starting at $4/mo',
        icon: 'gw-business-center',
        iconClass: 'glassIcon',
    },
    {
        title: 'Roadside Assist',
        subtitle: 'Loyalty Discount Applied',
        icon: 'gw-directions-car',
        iconClass: 'roadsideIcon',
    },
    {
        title: 'Bundle & Save',
        subtitle: 'Save up to 15% on combined policies',
        icon: 'gw-store',
        iconClass: 'bundleIcon',
    },
];

const OffersCard = (): JSX.Element => (
    <Card className={styles.offersCard}>
        <div className={styles.header}>
            <h2>{messages.title.defaultMessage}</h2>
        </div>

        <div className={styles.offersContainer}>
            {offers.map(offer => (
                <div key={offer.title} className={styles.offerRow}>
                    <div className={styles.leftSection}>
                        <div
                            className={`${styles.iconWrapper} ${
                                styles[offer.iconClass as keyof typeof styles]
                            }`}
                        >
                            <Icon icon={offer.icon} />
                        </div>

                        <div className={styles.offerContent}>
                            <h4>{offer.title}</h4>
                            <span>{offer.subtitle}</span>
                        </div>
                    </div>

                    <button className={styles.addButton}>
                        {String.fromCharCode(43)}
                    </button>
                </div>
            ))}
        </div>
    </Card>
);

export default OffersCard;
