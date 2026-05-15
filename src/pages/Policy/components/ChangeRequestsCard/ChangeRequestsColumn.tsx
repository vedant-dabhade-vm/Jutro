import { useTranslator } from '@jutro/locale';
import React from 'react';
import { TableColumn } from '../../../../components/Table/Table';
import type { ChangeRequestRow } from '../../Interfaces/commonInterfaces';

import styles from '../TabularCardHeader/TabularCardHeader.module.scss';
import messages from './ChangeRequestsCard.messages';

export const useChangeRequestsColumn = (): TableColumn<ChangeRequestRow>[] => {
    const translator = useTranslator();

    return [
        {
            field: 'requestDate',
            headerName: translator(messages.requestDate),
            sortable: false,
            renderCell: (row: ChangeRequestRow) => (
                <p className={styles.requestDateText}>{row.requestDate}</p>
            ),
        },
        {
            field: 'type',
            headerName: translator(messages.requestType),
            sortable: false,
            renderCell: (row: ChangeRequestRow) => (
                <p className={styles.changeTypeText}>{row.type}</p>
            ),
        },
        {
            field: 'status',
            headerName: translator(messages.requestStatus),
            renderCell: (row: ChangeRequestRow) => (
                <span
                    className={`${styles.statusBadge} ${styles[row.status.toLowerCase().replace(/_/g, '-')]}`}
                >
                    {row.status.replace('_', ' ')}
                </span>
            ),
        },
        {
            field: 'estimatedCompletion',
            headerName: translator(messages.estimatedCompletion),
            renderCell: (row: ChangeRequestRow) => (
                <p className={styles.estimatedCompletionText}>
                    {row.estimatedCompletion ?? '—'}
                </p>
            ),
        },
    ];
};
