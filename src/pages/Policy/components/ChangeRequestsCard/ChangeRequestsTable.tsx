import React from 'react';
import { Table } from '../../../../components/Table/Table';
import type { ChangeRequestRow } from '../../Interfaces/commonInterfaces';
import { useChangeRequestsColumn } from './ChangeRequestsColumn';

import styles from '../TabularCardHeader/TabularCardHeader.module.scss';

interface Props {
    rows: ChangeRequestRow[];
}

export const ChangeRequestsTable = ({ rows }: Props): JSX.Element => {
    const columns = useChangeRequestsColumn();

    return (
        <div className={styles.tabularCardTableWrapper}>
            <Table<ChangeRequestRow>
                className={styles.tabularCardTable}
                columns={columns}
                rows={rows}
                size="sm"
                dense
                sortable={false}
                aria-label="Change Requests"
            />
        </div>
    );
};
