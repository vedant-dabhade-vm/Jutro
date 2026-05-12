import { t } from 'testcafe';
import { screen } from '@testing-library/testcafe';
import { getConfig } from './TestConfig';

export async function appLogin(): Promise<void> {
    const usernameTextBox = screen.queryByRole('textbox', { name: 'Username' });
    const nextButton = screen.queryByRole('button', { name: 'Next' });

    await t
        .expect(usernameTextBox.visible)
        .ok({ timeout: 30000 })
        .typeText(usernameTextBox, getConfig('E2E_AUTH_USERNAME'))
        .click(nextButton);
}

export async function idpLogin(): Promise<void> {
    const passwordTextBox = screen.queryByLabelText('Password');
    const signInButton = screen.queryByRole('button', { name: 'Sign In' });

    await t
        .expect(passwordTextBox.visible)
        .ok({ timeout: 30000 })
        .typeText(passwordTextBox, getConfig('E2E_AUTH_PASSWORD'))
        .click(signInButton);
}
