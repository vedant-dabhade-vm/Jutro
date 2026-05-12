import { Role, t } from 'testcafe';
import Header from '../pageobjects/Header';
import { getDeployUrl, getConfig } from './TestConfig';
import { appLogin, idpLogin } from './LoginHelper';

async function waitForAppToFinishLoading(): Promise<void> {
    await t
        .expect(new Header().headerContainer().visible)
        .ok({ timeout: 60000 });
}

const authenticatedUserRole = Role(getDeployUrl(), async () => {
    await appLogin();
    await idpLogin();
    await waitForAppToFinishLoading();
});

function getUserRole(): Role {
    return getConfig('E2E_AUTH_ENABLED') === 'true'
        ? authenticatedUserRole
        : Role.anonymous();
}

export async function openApplication(): Promise<void> {
    await t.navigateTo(getDeployUrl()).useRole(getUserRole());
    await waitForAppToFinishLoading();
}
