import React from 'react';
import { Card } from '@jutro/components';
import { CalendarTodayIcon } from '@jutro/icons';
import { useTranslator } from '@jutro/locale';
import messages from './UpcomingScheduleCard.messages'
import styles from './UpcomingScheduleCard.module.scss';

export const UpcomingScheduleCard = (): JSX.Element => {
  const translator = useTranslator();

  return (
    <Card isPanel fullWidth className={styles.card}>
      <div className={styles.header}>
        <div className={styles.title}>{translator(messages.upcomingSchedule)}</div>
      </div>

      <div className={styles.scheduleList}>
        <div className={styles.scheduleItem}>
          <div className={styles.leftSection}>
            <CalendarTodayIcon size="medium" className={styles.icon} />
            <div className={styles.details}>
              <div className={styles.name}>{translator(messages.insurancePremium)}</div>
              <div className={styles.policy}>{translator(messages.policyId)}</div>
            </div>
          </div>
          <div className={styles.rightSection}>
            <div className={styles.amount}>{translator(messages.amount)}</div>
            <div className={styles.statusScheduled}>{translator(messages.scheduled)}</div>
          </div>
        </div>

        <div className={styles.scheduleItem}>
          <div className={styles.leftSection}>
            <CalendarTodayIcon size="medium" className={styles.icon} />
            <div className={styles.details}>
              <div className={styles.name}>{translator(messages.insurancePremium)}</div>
              <div className={styles.policy}>{translator(messages.policyId)}</div>
            </div>
          </div>
          <div className={styles.rightSection}>
            <div className={styles.amount}>{translator(messages.amount)}</div>
            <div className={styles.statusPending}>{translator(messages.pending)}</div>
          </div>
        </div>

        <div className={styles.scheduleItem}>
          <div className={styles.leftSection}>
            <CalendarTodayIcon size="medium" className={styles.icon} />
            <div className={styles.details}>
              <div className={styles.name}>{translator(messages.insurancePremium)}</div>
              <div className={styles.policy}>{translator(messages.policyId)}</div>
            </div>
          </div>
          <div className={styles.rightSection}>
            <div className={styles.amount}>{translator(messages.amount)}</div>
            <div className={styles.statusPending}>{translator(messages.pending)}</div>
          </div>
        </div>
      </div>
    </Card>
  );
};
