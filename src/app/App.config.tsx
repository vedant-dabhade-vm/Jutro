import React from 'react';

import { HelpPopoverItems } from '../components/HelpPopoverItems/HelpPopoverItems';
import Services from '../pages/Services/Services';
import { Settings } from '../pages/Settings/Settings';
import messages from './App.messages';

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
                redirect: '/settings',
            },
            {
                title: messages.pagesSettingsTitle,
                path: '/settings',
                exact: true,
                component: Settings,
            },
            {
                title: messages.pagesServicesTitle,
                path: '/services',
                exact: true,
                component: Services,
            },
        ],
        header: {
            showAvatar: true,
            commonAvatarRoutes: [
                {
                    title: messages.pagesSettingsTitle,
                    to: '/settings',
                },
                {
                    title: messages.pagesServicesTitle,
                    to: '/services',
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
    'floorplan.services': {
        type: 'floorplan',
        matches: ['/services'],
    },
};
