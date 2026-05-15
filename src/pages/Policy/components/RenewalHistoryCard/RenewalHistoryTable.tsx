import React from 'react';
import { Table } from '../../../../components/Table/Table';
import type { RenewalHistoryRow } from '../../Interfaces/commonInterfaces';
import { useRenewalHistoryColumns } from './RenewalHistoryColumn';

import styles from '../TabularCardHeader/TabularCardHeader.module.scss';

interface Props {
    rows: RenewalHistoryRow[];
}

export const RenewalHistoryTable = ({ rows }: Props): JSX.Element => {
    const columns = useRenewalHistoryColumns();

    return (
        <div className={styles.tabularCardTableWrapper}>
            <Table<RenewalHistoryRow>
                className={styles.tabularCardTable}
                columns={columns}
                rows={rows}
                size="sm"
                variant="outlined"
                dense
                sortable={false}
                aria-label="Renewal and History"
            />
        </div>
    );
};
