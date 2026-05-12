import { openApplication } from './utils/RoleInitializer';
import SettingsPage from './pageobjects/SettingsPage';
import Header from './pageobjects/Header';
import NavigationBar from './pageobjects/NavigationBar';

fixture(`Settings page`).beforeEach(async () => {
    await openApplication();
});

test('verify elements', async () => {
    const header = new Header();
    const navBar = new NavigationBar();
    const settingsPage = new SettingsPage();

    await header.verifyElements();
    await navBar.verifyLinks();
    await settingsPage.verifyTitle();
    await settingsPage.verifyLanguageCardComponents();
    await settingsPage.verifyThemeCardComponents();
    await settingsPage.verifyNavigationCardComponents();
    await settingsPage.verifyAboutCardComponents();
});
