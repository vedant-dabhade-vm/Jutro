import React from 'react';

import { Card } from '@jutro/components';

import messages from './RecentAlertsCard.messages';
import styles from './RecentAlertsCard.module.scss';

const alerts = [
    {
        icon: '⚠',
        title: 'Severe Storm Alert',
        description:
            'Hail storm predicted in your area tonight. Park vehicles under cover if possible.',
        time: '10 mins ago',
        type: 'danger',
    },
    {
        icon: '↻',
        title: 'Claim Status Update',
        description:
            'Claim #MC-8821: Adjuster assigned and scheduled for inspection on Thursday.',
        time: '2 hours ago',
        type: 'info',
    },
    {
        icon: '⌂',
        title: 'Policy Renewal',
        description:
            'Your Premium Auto policy is up for renewal in 15 days. Review your rates.',
        time: 'Yesterday',
        type: 'success',
    },
];

const RecentAlertsCard = (): JSX.Element => (
    <Card className={styles.recentAlertsCard}>
        <div className={styles.header}>
            <h2 className={styles.title}>{messages.title.defaultMessage}</h2>

            <div className={styles.badge}>
                <span className={styles.badgeText}>{String('3 NEW')}</span>
            </div>
        </div>

        <div className={styles.alertsContainer}>
            {alerts.map(alert => (
                <div key={alert.title} className={styles.alertRow}>
                    <div
                        className={`${styles.iconWrapper} ${
                            styles[alert.type]
                        }`}
                    >
                        {alert.icon}
                    </div>

                    <div className={styles.alertContent}>
                        <h4 className={styles.alertTitle}>{alert.title}</h4>

                        <span className={styles.alertDescription}>
                            {alert.description}
                        </span>

                        <span className={styles.timeLabel}>{alert.time}</span>
                    </div>
                </div>
            ))}
        </div>

        <div className={styles.footer}>
            <button className={styles.historyButton}>
                {messages.linkLabel.defaultMessage}
            </button>
        </div>
    </Card>
);

export default RecentAlertsCard;
