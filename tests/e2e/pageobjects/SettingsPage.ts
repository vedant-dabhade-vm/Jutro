import { t } from 'testcafe';
import { within, screen } from '@testing-library/testcafe';

export default class SettingsPage {
    async verifyTitle(): Promise<void> {
        await t
            .expect(screen.queryByRole('heading', { name: 'Settings' }).visible)
            .ok({ timeout: 60000 });
    }

    async verifyLanguageCardComponents(): Promise<void> {
        const languageCard = screen
            .queryByRole('heading', { name: 'Language and Regional format' })
            .parent(1);

        await t
            .expect(within(languageCard).queryByRole('heading').innerText)
            .eql('Language and Regional format');
        await t
            .expect(
                within(languageCard).queryByRole('textbox', {
                    name: 'Language',
                }).innerText
            )
            .eql('English');
        await t
            .expect(
                within(languageCard).queryByRole('textbox', {
                    name: 'Language and Regional format',
                }).innerText
            )
            .eql('English (United States)');
        await t
            .expect(
                within(languageCard).queryByRole('button', { name: 'Edit' })
                    .visible
            )
            .ok();
    }

    async verifyThemeCardComponents(): Promise<void> {
        const themeCard = screen
            .queryByRole('heading', { name: 'Theme' })
            .parent(1);

        await t
            .expect(within(themeCard).queryByRole('heading').innerText)
            .eql('Theme');
        await t
            .expect(
                within(themeCard).queryByRole('textbox', {
                    name: 'Current theme',
                }).innerText
            )
            .eql('sampleTheme');
        await t
            .expect(
                within(themeCard).queryByRole('button', { name: 'Edit' })
                    .visible
            )
            .ok();
    }

    async verifyNavigationCardComponents(): Promise<void> {
        const navigationCard = screen
            .queryByRole('heading', { name: 'Navigation' })
            .parent(1);

        await t
            .expect(within(navigationCard).queryByRole('heading').innerText)
            .eql('Navigation');
        await t
            .expect(
                within(navigationCard).queryByRole('textbox', {
                    name: 'Navigation placement',
                }).innerText
            )
            .eql('Top');
        await t
            .expect(
                within(navigationCard).queryByRole('button', { name: 'Edit' })
                    .visible
            )
            .ok();
    }

    async verifyAboutCardComponents(): Promise<void> {
        const aboutCard = screen
            .queryByRole('heading', { name: 'About' })
            .parent(1);

        await t.expect(within(aboutCard).queryByRole('img').visible).ok();
    }
}
