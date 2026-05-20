import { Card } from '@jutro/components';
import { useTranslator } from '@jutro/locale';
import React, { useEffect, useState } from 'react';

import { TabularCardHeader } from '../TabularCardHeader/TabularCardHeader';
import { RenewalHistoryTable } from './RenewalHistoryTable';

import type { RenewalHistoryRow } from '../../Interfaces/commonInterfaces';

import styles from '../TabularCardHeader/TabularCardHeader.module.scss';
import messages from './RenewalHistoryCard.messages';

interface Props {
    fetchRenewalHistory: () => Promise<RenewalHistoryRow[]>;
}

export const RenewalHistoryCard = ({
    fetchRenewalHistory,
}: Props): JSX.Element => {
    const translator = useTranslator();
    const [rows, setRows] = useState<RenewalHistoryRow[]>([]);

    useEffect(() => {
        fetchRenewalHistory().then(setRows);
    }, [fetchRenewalHistory]);

    return (
        <Card>
            <div className={styles.tabularCardContent}>
                <TabularCardHeader
                    title={translator(messages.renewalAndHistory)}
                />
                <RenewalHistoryTable rows={rows} />
            </div>
        </Card>
    );
};
