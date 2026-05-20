import React from 'react';

import styles from './AgencyTab.module.scss';

import { AgentProfileCard } from './AgencyTabComponents/AgentProfileCard/AgentProfileCard';
import { OfficeHoursCard } from './AgencyTabComponents/OfficeHoursCard/OfficeHoursCard';
import { OfficeLocationCard } from './AgencyTabComponents/OfficeLocationCard/OfficeLocationCard';
import { OnSiteInspectionsCard } from './AgencyTabComponents/OnSiteInspectionsCard/OnSiteInspectionsCard';
import { MultilingualSupportCard } from './AgencyTabComponents/MultilingualSupportCard/MultilingualSupportCard';
import { ClaimSupportCenterCard } from './AgencyTabComponents/ClaimSupportCenterCard/ClaimSupportCenterCard';

const AgencyTab = (): JSX.Element => (
        <div className={styles.dashboard}>
            <div className={styles.leftSection}>
                <AgentProfileCard />

                <OfficeHoursCard />
            </div>

            <div className={styles.rightSection}>
                <OfficeLocationCard />

                <div className={styles.infoCards}>
                    <OnSiteInspectionsCard />

                    <MultilingualSupportCard />
                </div>

                <ClaimSupportCenterCard />
            </div>
        </div>
    );


export default AgencyTab;