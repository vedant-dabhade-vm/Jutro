import { useTranslator } from '@jutro/locale';
import { Button } from '@jutro/components';
import React from 'react';
import { TableColumn } from '../../../../components/Table/Table';
import type { RenewalHistoryRow } from '../../Interfaces/commonInterfaces';
import styles from '../TabularCardHeader/TabularCardHeader.module.scss';
import messages from './RenewalHistoryCard.messages';

export const useRenewalHistoryColumns =
    (): TableColumn<RenewalHistoryRow>[] => {
        const translator = useTranslator();

        return [
            {
                field: 'termPeriod',
                headerName: translator(messages.termPeriod),
                sortable: false,
                renderCell: (row: RenewalHistoryRow) => (
                    <p className={styles.termPeriodText}>{row.termPeriod}</p>
                ),
            },
            {
                field: 'policyType',
                headerName: translator(messages.policyType),
                sortable: false,
                renderCell: (row: RenewalHistoryRow) => (
                    <p className={styles.policyTypeText}>{row.policyType}</p>
                ),
            },
            {
                field: 'premium',
                headerName: translator(messages.policyPremium),
                sortable: false,
                renderCell: (row: RenewalHistoryRow) => (
                    <p className={styles.premiumText}>{row.premium}</p>
                ),
            },
            {
                field: 'claims',
                headerName: translator(messages.policyClaims),
                renderCell: (row: RenewalHistoryRow) => (
                    <p
                        className={
                            row.claims !== '0'
                                ? `${styles.claimsDanger}`
                                : `${styles.claimsNormal}`
                        }
                    >
                        {row.claims}
                    </p>
                ),
            },
            {
                field: 'status',
                headerName: translator(messages.policyStatus),
                renderCell: (row: RenewalHistoryRow) => (
                    <span
                        className={`${styles.statusBadge} ${styles[row.status.toLowerCase().replace(/_/g, '-')]}`}
                    >
                        {row.status.replace('_', ' ')}
                    </span>
                ),
            },
            {
                field: 'action',
                headerName: translator(messages.action),
                sortable: false,
                renderCell: () => (
                    <Button
                        variant="tertiary"
                        label={translator(messages.view)}
                        size="small"
                    />
                ),
            },
        ];
    };
