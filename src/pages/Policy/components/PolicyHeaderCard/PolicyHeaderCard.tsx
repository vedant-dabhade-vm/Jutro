import { Button, Card } from '@jutro/components';
import { CheckCircleIcon, EditIcon } from '@jutro/icons';
import { useTranslator } from '@jutro/locale';

import React from 'react';

import type { PolicyHeaderData } from '../../Interfaces/commonInterfaces';

import styles from './PolicyHeaderCard.module.scss';
import messages from './PolicyHeaderCard.messages';

interface Props {
    policy: PolicyHeaderData;
    onRequestChange?: () => void;
    onRenew?: () => void;
}

export const PolicyHeaderCard = ({
    policy,
    onRequestChange,
    onRenew,
}: Props): JSX.Element => {
    const translator = useTranslator();

    return (
        <Card className={styles.policyHeaderCard}>
            <div className={styles.policyHeaderCardContent}>
                <div className={styles.policyHeader}>
                    {/* LEFT */}
                    <div className={styles.policyHeaderLeft}>
                        <div className={styles.policyStatusLine}>
                            <div className={styles.policyStatusBadge}>
                                <CheckCircleIcon /> {policy.status}
                            </div>

                            <h4>
                                {' •  '}
                                {translator(messages.policyNumber)}
                                {'  '}
                                {policy.policyNumber}
                            </h4>
                        </div>

                        <h1>{policy.policyType}</h1>

                        <h5>
                            {translator(messages.effectiveUntil)}
                            {': '}
                            {policy.endDate}
                        </h5>
                    </div>

                    {/* RIGHT */}
                    <div className={styles.policyHeaderRight}>
                        {onRequestChange && (
                            <Button
                                variant="secondary"
                                className={styles.buttonContent}
                                label={translator(messages.requestChange)}
                                icon={EditIcon}
                                onClick={onRequestChange}
                            />
                        )}
                        {onRenew && (
                            <Button
                                label={translator(messages.renewNow)}
                                onClick={onRenew}
                            />
                        )}
                    </div>
                </div>
            </div>
        </Card>
    );
};
