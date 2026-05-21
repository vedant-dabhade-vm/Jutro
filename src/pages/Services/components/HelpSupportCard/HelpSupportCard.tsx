import React from 'react';

import { Card, TextInput } from '@jutro/components';

import messages from './HelpSupportCard.messages';
import styles from './HelpSupportCard.module.scss';

const supportOptions = [
    {
        icon: '💬',
        title: 'Chat with Us',
        subtitle: 'LIVE NOW',
    },
    {
        icon: '📖',
        title: 'FAQs & Guides',
        subtitle: 'SELF-SERVICE',
    },
    {
        icon: '🎉',
        title: 'Policy Life Events',
        subtitle: 'UPDATES',
    },
];

const HelpSupportCard = (): JSX.Element => (
    <Card className={styles.helpSupportCard}>
        <div className={styles.topSection}>
            <h2 className={styles.title}>
                {messages.title.defaultMessage as string}
            </h2>

            <div className={styles.searchContainer}>
                <TextInput
                    label=""
                    placeholder={
                        messages.searchPlaceholder.defaultMessage as string
                    }
                />
            </div>
        </div>

        <div className={styles.optionsContainer}>
            {supportOptions.map(option => (
                <div key={option.title} className={styles.optionCard}>
                    <div className={styles.icon}>{option.icon}</div>

                    <h4 className={styles.optionTitle}>{option.title}</h4>

                    <span className={styles.optionSubtitle}>
                        {option.subtitle}
                    </span>
                </div>
            ))}
        </div>
    </Card>
);

export default HelpSupportCard;
