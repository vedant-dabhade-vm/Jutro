import React from 'react';

import { ClaimDocumentsCard } from './ClaimDocumentsCard/ClaimDocumentsCard';
import { EvidenceVaultCard } from './EvidenceVaultCard/EvidenceVaultCard';

import styles from './EvidenceDocumentSection.module.scss';

export const EvidenceDocumentSection = (): JSX.Element => {
    return (
        <div className={styles.layout}>
            <EvidenceVaultCard />
            <ClaimDocumentsCard />
        </div>
    );
};