import React from 'react';
import { Card, Button } from '@jutro/components';
import { SearchIcon } from '@jutro/icons';
import { useTranslator } from '@jutro/locale';
import messages from './BillingHistoryCard.messages';
import styles from './BillingHistoryCard.module.scss';

export const BillingHistoryCard = (): JSX.Element => {
  const translator = useTranslator();

  return (
    <Card isPanel fullWidth className={styles.card}>
      <div className={styles.header}>
        <div className={styles.title}>{translator(messages.billingHistory)}</div>

        <div className={styles.searchBar}>
          <SearchIcon size="small" className={styles.searchIcon} />
          <input
            type="text"
            placeholder={translator(messages.searchPlaceholder)}
            className={styles.searchInput}
          />
        </div>
      </div>

      <table className={styles.table}>
        <thead>
          <tr>
            <th>{translator(messages.date)}</th>
            <th>{translator(messages.policyDescription)}</th>
            <th>{translator(messages.amount)}</th>
            <th>{translator(messages.status)}</th>
            <th className={styles.actionsHeader}>{translator(messages.actions)}</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>Sep 15, 2023</td>
            <td>
              <div className={styles.policyTitle}>Auto Premium Payment</div>
              <div className={styles.policySub}>Method: Visa •••• 4242</div>
            </td>
            <td className={styles.amountBold}>$428.50</td>
            <td><span className={styles.statusSuccess}>SUCCESS</span></td>
            <td className={styles.actions}>
              <span className={styles.link}>View</span> |{' '}
              <span className={styles.link}>Receipt</span>
            </td>
          </tr>

          <tr>
            <td>Aug 15, 2023</td>
            <td>
              <div className={styles.policyTitle}>Auto Premium Payment</div>
              <div className={styles.policySub}>Method: Visa •••• 4242</div>
            </td>
            <td className={styles.amountBold}>$428.50</td>
            <td><span className={styles.statusSuccess}>SUCCESS</span></td>
            <td className={styles.actions}>
              <span className={styles.link}>View</span> |{' '}
              <span className={styles.link}>Receipt</span>
            </td>
          </tr>

          <tr>
            <td>Jul 17, 2023</td>
            <td>
              <div className={styles.policyTitle}>Late Fee Adjustment</div>
              <div className={styles.policySub}>Reference: ADJ-922</div>
            </td>
            <td className={styles.amountFailed}>$25.00</td>
            <td><span className={styles.statusFailed}>FAILED</span></td>
            <td className={styles.actions}>
              <span className={styles.link}>View</span> |{' '}
              <span className={styles.link}>Retry</span>
            </td>
          </tr>
        </tbody>
      </table>

      <div className={styles.footer}>
        <span>{translator(messages.showing)}</span>
        <div className={styles.pagination}>
          <Button label="1" className={`${styles.pageButton} ${styles.active}`} />
          <Button label="2" className={styles.pageButton} />
          <Button label="3" className={styles.pageButton} />
        </div>
      </div>
    </Card>
  );
};
