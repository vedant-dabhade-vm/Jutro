import React from 'react';

import { Button, Card } from '@jutro/components';

import { KeyboardArrowUpIcon } from '@jutro/icons';

import { useTranslator } from '@jutro/locale';

import messages from './ClaimHistorySection.messages';
import styles from './ClaimHistorySection.module.scss';

export const ClaimHistorySection = (): JSX.Element => {
    const translator = useTranslator();

    const rows = [
        {
            id: 'APC-8271',
            type: 'Comprehensive (Theft)',
            date: 'May 14, 2026',
            amount: '$1,240.00',
            status: 'Archived',
            archived: true,
        },
        {
            id: 'APC-7110',
            type: 'Glass Repair',
            date: 'April 02, 2026',
            amount: '$225.50',
            status: 'Paid',
        },
        {
            id: 'APC-4432',
            type: 'Collision (At Fault)',
            date: 'March 18, 2026',
            amount: '$4,800.00',
            status: 'Paid',
        },
    ];

    return (
        <Card
            isPanel fullWidth
            className={styles.card}
        >
            <div className={styles.title}>
                {translator(messages.title)}
            </div>

            <div className={styles.tableWrapper}>
                <table className={styles.table}>
                    <thead>
                        <tr>
                            <th>
                                <div className={styles.headerCell}>
                                    {translator(messages.claimId)}

                                    <KeyboardArrowUpIcon
                                        className={styles.sortIcon}
                                    />
                                </div>
                            </th>

                            <th>
                                <div className={styles.headerCell}>
                                    {translator(messages.type)}

                                    <KeyboardArrowUpIcon
                                        className={styles.sortIcon}
                                    />
                                </div>
                            </th>

                            <th>
                                <div className={styles.headerCell}>
                                    {translator(messages.dateFiled)}

                                    <KeyboardArrowUpIcon
                                        className={styles.sortIcon}
                                    />
                                </div>
                            </th>

                            <th>
                                <div className={styles.headerCell}>
                                    {translator(messages.amountPaid)}

                                    <KeyboardArrowUpIcon
                                        className={styles.sortIcon}
                                    />
                                </div>
                            </th>

                            <th>
                                <div className={styles.headerCell}>
                                    {translator(messages.status)}

                                    <KeyboardArrowUpIcon
                                        className={styles.sortIcon}
                                    />
                                </div>
                            </th>

                            <th>
                                <div className={styles.headerCell}>
                                    {translator(messages.action)}

                                    <KeyboardArrowUpIcon
                                        className={styles.sortIcon}
                                    />
                                </div>
                            </th>
                        </tr>
                    </thead>

                    <tbody>
                        {rows.map((row) => (
                            <tr key={row.id}>
                                <td>{row.id}</td>

                                <td>{row.type}</td>

                                <td>{row.date}</td>

                                <td>{row.amount}</td>

                                <td>
                                    <div
                                        className={
                                            row.archived
                                                ? styles.archived
                                                : styles.paid
                                        }
                                    >
                                        {row.status}
                                    </div>
                                </td>

                                <td>
                                    <Button
                                        variant="tertiary"
                                        label="Details"
                                    />
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </Card>
    );
};