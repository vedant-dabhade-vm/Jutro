import { Card } from '@jutro/components';
import { useTranslator } from '@jutro/locale';
import React, { useEffect, useState } from 'react';

import { TabularCardHeader } from '../TabularCardHeader/TabularCardHeader';
import { ChangeRequestsTable } from './ChangeRequestsTable';

import type { ChangeRequestRow } from '../../Interfaces/commonInterfaces';

import styles from '../TabularCardHeader/TabularCardHeader.module.scss';
import messages from './ChangeRequestsCard.messages';

interface Props {
    fetchChangeRequests: () => Promise<ChangeRequestRow[]>;
}

export const ChangeRequestsCard = ({
    fetchChangeRequests,
}: Props): JSX.Element => {
    const translator = useTranslator();
    const [rows, setRows] = useState<ChangeRequestRow[]>([]);

    useEffect(() => {
        fetchChangeRequests().then(setRows);
    }, [fetchChangeRequests]);

    return (
        <Card>
            <div className={styles.tabularCardContent}>
                <TabularCardHeader
                    title={translator(messages.changeRequests)}
                    rightSlot={
                        rows.length > 0 && (
                            <span className={styles.recordCountPill}>
                                {rows.length} {translator(messages.records)}
                            </span>
                        )
                    }
                />
                <ChangeRequestsTable rows={rows} />
            </div>
        </Card>
    );
};
