import React from 'react';
import { Card } from '@jutro/components';
import { AccountBalanceIcon } from '@jutro/icons';
import { useTranslator } from '@jutro/locale';
import messages from './ClaimPayoutCard.messages';
import styles from './ClaimPayoutCard.module.scss';

export const ClaimPayoutCard = (): JSX.Element => {
  const translator = useTranslator();

  return (
    <Card isPanel fullWidth className={styles.card}>
      <div className={styles.header}>
        <div className={styles.title}>
          <AccountBalanceIcon size="medium" className={styles.icon} />
          {translator(messages.claimPayouts)}
        </div>
      </div>

      <div className={styles.claimId}>{translator(messages.claimId)}</div>

      <div className={styles.claimStatus}>
        <span className={styles.statusProcessing}>{translator(messages.processing)}</span>
      </div>

      <div className={styles.progressBar}>
        <div className={styles.progressFill}></div>
      </div>

      <div className={styles.arrivalText}>{translator(messages.expectedArrival)}</div>

      <div className={styles.divider}></div>

      <div className={styles.methodRow}>
        <span className={styles.methodLabel}>{translator(messages.method)}</span>
        <span className={styles.changeLink}>{translator(messages.change)}</span>
      </div>
    </Card>
  );
};
