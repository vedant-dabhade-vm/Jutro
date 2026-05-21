import React from 'react';
import { AutoPayCard } from './Components/Autopay/AutoPayCard';
import { PremiumCard } from './Components/PremiumMethods/PremiumMethods';
import { ClaimPayoutCard } from './Components/ClaimPayment/ClaimPayoutCard';
import { PaymentMethodsCard } from './Components/PaymentMethods/PaymentMethodsCard';
import { UpcomingScheduleCard } from './Components/UpcomingSchedule/UpcomingScheduleCard';
import { BillingHistoryCard } from './Components/BillingHistory/BillingHistoryCard';
import styles from './Billing.module.scss';

export const BillingPage = (): JSX.Element => {
  return (
    <>
      <div className={styles.billingHeader}>
        <div className={styles.headerLeft}>
          <h2 className={styles.title}>Billing Dashboard</h2>
          <p className={styles.subtitle}>
            Manage your premiums, payment methods, and claim payouts.
          </p>
        </div>

        <button className={styles.downloadBtn}>
          <span className={styles.downloadIcon}>⬇</span> Download All Statements
        </button>
      </div>

      <div className={styles.billingRow}>
        <PremiumCard />
        <AutoPayCard />
        <ClaimPayoutCard />
      </div>

      <div className={styles.billingRowTall}>
        <PaymentMethodsCard />
        <UpcomingScheduleCard />
      </div>

      <div className={styles.billingHistorySection}>
        <BillingHistoryCard />
      </div>
    </>
  );
};
