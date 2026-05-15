import { CoverageIcon } from '@jutro/icons';
import { useTranslator } from '@jutro/locale';
import React, { useEffect, useState } from 'react';

import { DocumentCard } from '../DocumentCard/DocumentCard';
import type { PolicyDocument } from '../../Interfaces/commonInterfaces';

import styles from '../DocumentCard/DocumentCard.module.scss';
import messages from './BinderLetterCard.messages';

interface Props {
    fetchBinderLetter: () => Promise<PolicyDocument | null>;
}

export const BinderLetterCard = ({
    fetchBinderLetter,
}: Props): JSX.Element | null => {
    const translator = useTranslator();
    const [doc, setDoc] = useState<PolicyDocument | null>(null);

    useEffect(() => {
        const loadBinderLetter = async () => {
            const data = await fetchBinderLetter();

            setDoc(data);
        };

        loadBinderLetter();
    }, [fetchBinderLetter]);

    if (!doc) {
        return null;
    }

    return (
        <div key={doc.id} className={styles.documentCardContainer}>
            <DocumentCard
                title={translator(messages.binderLetter)}
                description={doc.description}
                fileMeta={doc.fileMeta}
                icon={<CoverageIcon size="medium" />}
                onDownload={() => window.open(doc.downloadUrl, '_blank')}
            />
        </div>
    );
};
