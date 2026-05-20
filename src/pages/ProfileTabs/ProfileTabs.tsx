import React, { useState } from 'react';
import { TabSet, Tab } from '@jutro/components';
import { useTranslator } from '@jutro/locale';
import ProfileTab from './ProfileTab';
import DocumentsTab from './DocumentsTab';
import AgencyTab from './AgencyTab';
import SettingsTab from './SettingsTab';
import messages from './ProfileTabs.messages';

type ActiveTab =
    | 'profile'
    | 'documents'
    | 'agency'
    | 'settings';

const ProfileTabs = (): JSX.Element => {
    const translator = useTranslator();

    const [activeTab, setActiveTab] =
        useState<ActiveTab>('profile');

    const handleTabChange = (
        tab?: string
    ): void => {
        if (
            tab === 'profile' ||
            tab === 'documents' ||
            tab === 'agency' ||
            tab === 'settings'
        ) {
            setActiveTab(tab);
        }
    };

    const tabHeading = {
        profile: {
            title: messages.profile,
            subHeading:
                messages.profileSubheading,
        },

        documents: {
            title: messages.documents,
            subHeading:
                messages.documentsSubheading,
        },

        agency: {
            title: messages.agency,
            subHeading:
                messages.agencySubheading,
        },

        settings: {
            title: messages.settings,
            subHeading:
                messages.settingsSubheading,
        },
    };

    return (
        <section>
            <h1>
                {translator(
                    tabHeading[activeTab].title
                )}
            </h1>

            <p>
                {translator(
                    tabHeading[activeTab]
                        .subHeading
                )}
            </p>

            <div>
                <TabSet
                    activeTab={activeTab}
                    onTabChange={handleTabChange}
                >
                    <Tab
                        id="profile"
                        heading={translator(
                            messages.profile
                        )}
                    >
                        <ProfileTab />
                    </Tab>

                    <Tab
                        id="documents"
                        heading={translator(
                            messages.documents
                        )}
                    >
                        <DocumentsTab />
                    </Tab>

                    <Tab
                        id="agency"
                        heading={translator(
                            messages.agency
                        )}
                    >
                        <AgencyTab />
                    </Tab>

                    <Tab
                        id="settings"
                        heading={translator(
                            messages.settings
                        )}
                    >
                        <SettingsTab />
                    </Tab>
                </TabSet>
            </div>
        </section>
    );
};

export default ProfileTabs;