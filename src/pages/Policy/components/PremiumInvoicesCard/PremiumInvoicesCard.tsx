import { ReceiptIcon } from '@jutro/icons';
import { useTranslator } from '@jutro/locale';

import React, { useEffect, useState } from 'react';
import { DocumentCard } from '../DocumentCard/DocumentCard';
import type { PolicyDocument } from '../../Interfaces/commonInterfaces';
import styles from '../DocumentCard/DocumentCard.module.scss';
import messages from './PremiumInvoicesCard.messages';

interface Props {
    fetchInvoices: () => Promise<PolicyDocument | null>;
}

export const PremiumInvoicesCard = ({
    fetchInvoices,
}: Props): JSX.Element | null => {
    const translator = useTranslator();
    const [doc, setDoc] = useState<PolicyDocument | null>(null);

    useEffect(() => {
        const loadDocs = async () => {
            const data = await fetchInvoices();

            setDoc(data);
        };

        loadDocs();
    }, [fetchInvoices]);

    if (!doc) {
        return null;
    }

    return (
        <div key={doc.id} className={styles.documentCardContainer}>
            <DocumentCard
                title={translator(messages.premiumInvoices)}
                description={doc.description}
                fileMeta={doc.fileMeta}
                icon={<ReceiptIcon size="medium" />}
                onDownload={() => window.open(doc.downloadUrl, '_blank')}
            />
        </div>
    );
};
