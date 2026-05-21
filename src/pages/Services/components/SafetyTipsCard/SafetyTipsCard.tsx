import React from 'react';

import { Card, Icon } from '@jutro/components';

import homeImage from '../../../../assets/images/home.jpg';
import winterImage from '../../../../assets/images/winter.jpg';
import messages from './SafetyTipsCard.messages';
import styles from './SafetyTipsCard.module.scss';

const tips = [
    {
        title: 'Winter Driving Prep',
        description:
            'Check tire pressure and emergency kits before the freeze.',
        image: winterImage,
    },
    {
        title: 'Home Maintenance',
        description: 'Clean gutters to prevent water damage from heavy rain.',
        image: homeImage,
    },
];

const SafetyTipsCard = (): JSX.Element => (
    <Card className={styles.safetyTipsCard}>
        <div className={styles.header}>
            <div className={styles.titleSection}>
                <div className={styles.iconWrapper}>
                    <Icon icon="gw-coverage" />
                </div>

                <h2>{messages.title.defaultMessage}</h2>
            </div>
        </div>

        {tips.map(tip => (
            <div key={tip.title} className={styles.tipContent}>
                <img
                    src={tip.image}
                    alt={tip.title}
                    className={styles.tipImage}
                />

                <div className={styles.textContent}>
                    <h4>{tip.title}</h4>
                    <span>{tip.description}</span>
                </div>
            </div>
        ))}
    </Card>
);

export default SafetyTipsCard;
