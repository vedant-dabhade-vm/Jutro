import React from 'react';

import { Button } from '@jutro/components';

import { ChatIcon } from '@jutro/icons';

import styles from './ChatSupportButton.module.scss';

export const ChatSupportButton = (): JSX.Element => {
    return (
        <div className={styles.wrapper}>
            <Button
                className={styles.chatButton}
                icon={ChatIcon}
                hideLabel
                variant="primary"
            />

            <div className={styles.badge}>
                1
            </div>
        </div>
    );
};