import { CoveragesIcon } from '@jutro/icons';
import { useTranslator } from '@jutro/locale';

import React, { useEffect, useState } from 'react';
import { DocumentCard } from '../DocumentCard/DocumentCard';
import type { PolicyDocument } from '../../Interfaces/commonInterfaces';
import styles from '../DocumentCard/DocumentCard.module.scss';
import messages from './RenewalPackageCard.messages';

interface Props {
    fetchRenewalPackage: () => Promise<PolicyDocument | null>;
}

export const RenewalPackageCard = ({
    fetchRenewalPackage,
}: Props): JSX.Element | null => {
    const translator = useTranslator();
    const [doc, setDoc] = useState<PolicyDocument | null>(null);

    useEffect(() => {
        const loadDocs = async () => {
            const data = await fetchRenewalPackage();

            setDoc(data);
        };

        loadDocs();
    }, [fetchRenewalPackage]);

    if (!doc) {
        return null;
    }

    return (
        <div key={doc.id} className={styles.documentCardContainer}>
            <DocumentCard
                title={translator(messages.renewalPackage)}
                description={doc.description}
                fileMeta={doc.fileMeta}
                icon={<CoveragesIcon size="medium" />}
                onDownload={() => window.open(doc.downloadUrl, '_blank')}
            />
        </div>
    );
};
