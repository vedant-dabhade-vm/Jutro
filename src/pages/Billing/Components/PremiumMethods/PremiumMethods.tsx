import React from 'react';
import { Card, Button } from '@jutro/components';
import { CalendarTodayIcon, CreditCardIcon, AccountBalanceIcon } from '@jutro/icons';
import { useTranslator } from '@jutro/locale';
import messages from './Premium.messages';
import styles from './PremiumMethods.module.scss';

export const PremiumCard = (): JSX.Element => {
  const translator = useTranslator();

  return (
    <Card id={PremiumCard.name} isPanel className={styles.card}>
      <div className={styles.header}>
        <div className={styles.title}>{translator(messages.totalBalance)}</div>
        <div className={styles.amount}>{translator(messages.amount)}</div>
        <div className={styles.due}>
          <CalendarTodayIcon size="small" /> {translator(messages.dueDate)}
        </div>
      </div>

      <div className={styles.buttonWrapper}>
        <Button
          label={translator(messages.payNow)}
          icon={<CreditCardIcon size="medium" />}
          className={styles.payButton}
        />
      </div>

      <div className={styles.iconRow}>
        <CreditCardIcon size="large" />
        <AccountBalanceIcon size="large" />
        <CalendarTodayIcon size="large" />
      </div>
    </Card>
  );
};
