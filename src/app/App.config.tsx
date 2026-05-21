import React from 'react';
import { HelpPopoverItems } from '../components/HelpPopoverItems/HelpPopoverItems';
import { Settings } from '../pages/Settings/Settings';
import { ProfileTabs } from '../pages/ProfileTabs';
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
                redirect: '/Settings',
            },
            {
                title: messages.pagesSettingsTitle,
                path: '/settings',
                exact: true,
                component: Settings,
            },
            {
                title: messages.pagesProfileTitle,
                path: '/profile',
                exact: true,
                component: ProfileTabs,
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
