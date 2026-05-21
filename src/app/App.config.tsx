import React from 'react';
import { HelpPopoverItems } from '../components/HelpPopoverItems/HelpPopoverItems';
import { Settings } from '../pages/Settings/Settings';
import messages from './App.messages';
import ClaimTab from 'src/pages/claims/ClaimTab';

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
                title: 'claims',
                path: '/claims',
                exact: true,
                component: ClaimTab,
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
