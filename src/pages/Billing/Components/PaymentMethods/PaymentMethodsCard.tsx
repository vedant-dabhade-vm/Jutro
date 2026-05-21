import React from 'react';
import { Card } from '@jutro/components';
import { AddIcon } from '@jutro/icons';
import { useTranslator } from '@jutro/locale';
import messages from './PaymentMethodsCard.messages';
import styles from './PaymentMethodsCard.module.scss';

export const PaymentMethodsCard = (): JSX.Element => {
  const translator = useTranslator();

  return (
    <Card isPanel fullWidth className={styles.card}>
      <div className={styles.header}>
        <div className={styles.title}>{translator(messages.paymentMethods)}</div>
        <div className={styles.addMethod}>
          <AddIcon size="small" className={styles.addIcon} />
          <span className={styles.addText}>{translator(messages.addMethod)}</span>
        </div>
      </div>

      <div className={styles.methodList}>
        <div className={styles.methodItem}>
          <div className={styles.methodLeft}>
            <div className={styles.methodLogo}>VISA</div>
            <div className={styles.methodDetails}>
              <div className={styles.methodName}>Visa Platinum •••• 2520</div>
              <div className={styles.methodSubtext}>Primary for Auto‑pay</div>
            </div>
          </div>
        </div>

        <div className={styles.methodItem}>
          <div className={styles.methodLeft}>
            <div className={styles.methodLogo}>CHASE</div>
            <div className={styles.methodDetails}>
              <div className={styles.methodName}>Chase Savings •••• 1330</div>
              <div className={styles.methodSubtext}>Backup payment method</div>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};
