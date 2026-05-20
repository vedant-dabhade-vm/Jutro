import { Card, Button } from '@jutro/components';
import { QuoteIcon } from '@jutro/icons';
import { useTranslator } from '@jutro/locale';
import React, { useEffect, useState } from 'react';
import type { AwaitingSignatureDocument } from '../../Interfaces/commonInterfaces';

import styles from './AwaitingSummaryCard.module.scss';
import messages from './AwaitingSignatureCard.messages';

interface Props {
    fetchAwaitingSignature: () => Promise<AwaitingSignatureDocument | null>;
}

export const AwaitingSignatureCard = ({
    fetchAwaitingSignature,
}: Props): JSX.Element | null => {
    const translator = useTranslator();
    const [doc, setDoc] = useState<AwaitingSignatureDocument | null>(null);

    useEffect(() => {
        const loadDoc = async () => {
            const data = await fetchAwaitingSignature();

            setDoc(data);
        };

        loadDoc();
    }, [fetchAwaitingSignature]);

    if (!doc) {
        return null;
    }

    return (
        <Card className={styles.awaitingSignatureCard}>
            <div className={styles.awaitingSignatureCardContent}>
                <div className={styles.awaitingSignatureCardHeader}>
                    <div className={styles.awaitingSignatureIcon}>
                        <QuoteIcon size="medium" />
                    </div>

                    <h3>{translator(messages.awaitingSignature)}</h3>
                </div>

                {/* Content */}
                <div className={styles.awaitingSignatureCardBodyWrapper}>
                    <h4>{doc.documentName}</h4>

                    <Button
                        label={translator(messages.signNow)}
                        className={styles.awaitingSignatureSignNow}
                        onClick={() => window.open(doc.signUrl, '_blank')}
                    />
                </div>
            </div>
        </Card>
    );
};
