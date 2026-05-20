import React from 'react';
import { ProfileTabs } from 'src/pages/ProfileTabs';
import { HelpPopoverItems } from '../components/HelpPopoverItems/HelpPopoverItems';
import { Settings } from '../pages/Settings/Settings';
import messages from './App.messages';

export default {
    'floorplan.default': {
        type: 'floorplan',
        scrollContent: false,
        showLeftSide: true,
        showRightSide: false,
        showSubHeader: false,
        showFooter: true,

        footer: {
            copyrightText: '© 2026 @valuemomentum. All rights reserved.',
        },

        routes: [
          
              {
                title: 'Profile',
                path: '/',
                exact: true,
                component: ProfileTabs,
                icon: 'mi-dashboard',
            },
            {
                title: 'Dashboard',
                path: '/dashboard',
                exact: true,
                component: Settings,
                icon: 'mi-dashboard',
            },
            {
                title: 'Billing',
                path: '/billing',
                exact: true,
                component: Settings,
                icon: 'mi-receipt',
            },
            {
                title: 'Claims',
                path: '/claims',
                exact: true,
                component: Settings,
                icon: 'mi-description',
            },
            {
                title: 'Policy',
                path: '/policy',
                exact: true,
                component: Settings,
                icon: 'mi-insert-drive-file',
            },
            {
                title: 'Services',
                path: '/services',
                exact: true,
                component: Settings,
                icon: 'mi-settings',
            },
        ],

        sideRoutes: [],

        header: {
            logoSrc: './images/logo.png',
            showAvatar: true,
            showNotifications: true,
            showSearch: true,
            showHelp: true,
            showAppSwitcher: false,
            showLanguageSelector: false,
            commonAvatarRoutes: [
                {
                    title: messages.pagesSettingsTitle,
                    to: '/settings',
                },
            ],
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