import React from 'react';

import { DigitalDocuments } from './components/DigitalDocuments/DigitalDocuments';
import { DocumentVault } from './components/DocumentVault/DocumentVault';

import styles from './DocumentsPage.module.scss';

export const DocumentsPage = (): JSX.Element => (
    <section className={styles.documentsPage}>
        <DocumentVault />

        <DigitalDocuments />
    </section>
);