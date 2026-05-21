import React, { useState } from 'react';
import { Card } from '@jutro/components';
import { Switch } from '@jutro/components/new';
import { CreditCardIcon, CheckCircleIcon } from '@jutro/icons';
import { useTranslator } from '@jutro/locale';
import messages from './AutoPayCard.messages';
import styles from './AutoPayCard.module.scss';

export const AutoPayCard = (): JSX.Element => {
  const translator = useTranslator();
  const [enabled, setEnabled] = useState(true);

  return (
    <Card isPanel fullWidth className={styles.card}>
      <div className={styles.header}>
        <div className={styles.title}>{translator(messages.autoPay)}</div>
        <Switch
          label="Switch"
          checked={enabled}
          onChange={e => setEnabled(e.target.checked)}
          className={styles.toggle}
        />
      </div>

      <div className={styles.statusRow}>
        <CheckCircleIcon
          size="small"
          className={enabled ? styles.enabledIcon : styles.disabledIcon}
        />
        <span className={enabled ? styles.enabledText : styles.disabledText}>
          {enabled ? translator(messages.enabled) : translator(messages.disabled)}
        </span>
      </div>

      <div className={styles.paymentBox}>
        <div className={styles.paymentLeft}>
          <CreditCardIcon size="medium" />
          <div className={styles.paymentDetails}>
            <span className={styles.paymentText}>{translator(messages.cardInfo)}</span>
            <span className={styles.expiry}>{translator(messages.expiry)}</span>
          </div>
        </div>
        <div className={styles.update}>{translator(messages.update)}</div>
      </div>

      <div className={styles.footerText}>
        {translator(messages.nextCharge)}
      </div>
    </Card>
  );
};
