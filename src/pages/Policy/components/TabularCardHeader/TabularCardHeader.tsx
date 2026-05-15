import React from 'react';

import styles from './TabularCardHeader.module.scss';

interface Props {
    title: string;
    rightSlot?: React.ReactNode;
}

export const TabularCardHeader = ({ title, rightSlot }: Props): JSX.Element => (
    <div className={styles.tabularCardHeader}>
        <h3>{title}</h3>

        {rightSlot && <div>{rightSlot}</div>}
    </div>
);
