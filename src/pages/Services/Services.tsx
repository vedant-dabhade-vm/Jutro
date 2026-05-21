import React from 'react';

import AccidentGuideCard from './components/AccidentGuideCard/AccidentGuideCard';
import FeedbackCard from './components/FeedbackCard/FeedbackCard';
import HelpSupportCard from './components/HelpSupportCard/HelpSupportCard';
import OffersCard from './components/OffersCard/OffersCard';
import PageHeader from './components/PageHeader/PageHeader';
import RecentAlertsCard from './components/RecentAlertsCard/RecentAlertsCard';
import SafetyTipsCard from './components/SafetyTipsCard/SafetyTipsCard';
import styles from './Services.module.scss';

const Services = (): JSX.Element => (
    <div className={styles.servicesPage}>
        <PageHeader />

        <div className={styles.contentLayout}>
            <div className={styles.leftSection}>
                <HelpSupportCard />

                <AccidentGuideCard />
            </div>

            <div className={styles.rightSection}>
                <RecentAlertsCard />
            </div>
        </div>

        <div className={styles.bottomSection}>
            <SafetyTipsCard />
            <FeedbackCard />
            <OffersCard />
        </div>
    </div>
);

export default Services;
