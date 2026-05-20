import React from 'react';

import { ContactDetailsCard } from './ProfileComponents/ContactDetailsCard/ContactDetailsCard';
import { PersonalDetailsCard } from './ProfileComponents/PersonalDetailcard/PersonalDetailsCard';
import { RecentActivityCard } from './ProfileComponents/RecentActivityCard/RecentActivityCard';
import { SecurityOverviewCard } from './ProfileComponents/SecurityOverviewCard/SecurityOverviewCard';

import styles from './ProfileTab.module.scss';

const ProfileTab = (): JSX.Element => (
        <div className={styles.container}>
            <div className={styles.topSection}>
                <div className={styles.personalCard}>
                    <PersonalDetailsCard />
                </div>

                <div className={styles.contactCard}>
                    <ContactDetailsCard />
                </div>
            </div>

            <SecurityOverviewCard />

            <RecentActivityCard />
        </div>
    );


export default ProfileTab;