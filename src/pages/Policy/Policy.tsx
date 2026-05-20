import { TabSet, Tab } from '@jutro/components';
import { Flex } from '@jutro/layout';
import { useTranslator } from '@jutro/locale';
import React from 'react';
import { PersonalAutoTab } from './components/PolicyTabs/PersonalAutoTab';
import { HomeownersTab } from './components/PolicyTabs/HomeownersTab';
import styles from './Policy.module.scss';
import messages from './Policy.messages';

export const Policy = (): JSX.Element => {
    const translator = useTranslator();

    return (
        <Flex direction="column">
            <div>
                <TabSet activeTab="tab-1">
                    <Tab heading="Personal Auto" id="tab-1">
                        <div className={styles.tabSubheader}>
                            <h3>{translator(messages.manageAutoPolicy)}</h3>
                        </div>
                        <PersonalAutoTab />
                    </Tab>
                    <Tab heading="Homeowners" id="tab-2">
                        <div className={styles.tabSubheader}>
                            <h3>{translator(messages.manageHomePolicy)}</h3>
                        </div>
                        <HomeownersTab />
                    </Tab>
                </TabSet>
            </div>
        </Flex>
    );
};
