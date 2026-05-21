import React from 'react';
import { HelpPopoverItems } from '../components/HelpPopoverItems/HelpPopoverItems';
import { Settings } from '../pages/Settings/Settings';
import messages from './App.messages';
import { BillingPage } from 'src/pages/Billing/Billing';

export default {
    'floorplan.default': {
        type: 'floorplan',
        scrollContent: false,
        showLeftSide: false,
        showRightSide: false,
        showFooter: false,
        routes: [
            {
                path: '/',
                exact: true,
                showOnNavBar: false,
                redirect: '/Settings',
            },
            {
                title: messages.pagesSettingsTitle,
                path: '/billing',
                exact: true,
                component: BillingPage,
            },
        ],
        header: {
            showAvatar: true,
            commonAvatarRoutes: [
                {
                    title: messages.pagesSettingsTitle,
                    to: '/settings',
                },
            ],
            showNotifications: true,
            logoSrc: './images/guidewire-logo-dark.svg',
            logoTitle: 'Guidewire',
            showHelp: true,
            showAppSwitcher: false,
            showLanguageSelector: true,
            renderHelpPopoverItems(): React.JSX.Element {
                return <HelpPopoverItems />;
            },
        },
    },
    'floorplan.settings': {
        type: 'floorplan',
        matches: ['/settings'],
    },
};
