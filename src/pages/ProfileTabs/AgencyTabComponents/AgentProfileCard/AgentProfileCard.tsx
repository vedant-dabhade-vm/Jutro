import { Button, Card } from '@jutro/components';
import {
    MailIcon,
    PhoneIcon,
} from '@jutro/icons';
import { useTranslator } from '@jutro/locale';
import React from 'react';

import messages from './AgentProfileCard.messages';
import styles from './AgentProfileCard.module.scss';

export const AgentProfileCard = (): JSX.Element => {
    const translator = useTranslator();

 
    return (
        <Card
            isPanel
            fullWidth
            className={styles.card}
        >
            <div className={styles.profileSection}>
                <div className={styles.avatar}>
                    {translator(messages.agentInitial)}
                </div>

                <div className={styles.name}>
                    {translator(messages.agentName)}
                </div>

                <div className={styles.role}>
                    {translator(messages.agentRole)}
                </div>
            </div>

            <div className={styles.badges}>
                <div className={styles.ratingBadge}>
                    {translator(messages.rating)}
                </div>

                <div className={styles.topRatedBadge}>
                    {translator(messages.topRated)}
                </div>
            </div>

            <div className={styles.contactList}>
                <div className={styles.contactItem}>
                    <MailIcon className={styles.icon} />

                    <div className={styles.contactText}>
                        {translator(messages.email)}
                    </div>
                </div>

                <div className={styles.contactItem}>
                    <PhoneIcon className={styles.icon} />

                    <div className={styles.contactText}>
                        {translator(messages.phone)}
                    </div>
                </div>
            </div>

            <Button
                className={styles.bookButton}
                label={translator(messages.bookCall)}
                variant="primary"
                fullWidth
              
            />
        </Card>
    );
};