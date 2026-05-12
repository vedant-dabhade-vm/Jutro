import { t } from 'testcafe';
import { within, screen } from '@testing-library/testcafe';

export default class NavigationBar {
    navigationBarContainer: Selector;

    constructor() {
        this.navigationBarContainer = screen.getByRole('navigation');
    }

    async verifyLinkIsDisplayed(name: string): Promise<void> {
        await t
            .expect(
                within(this.navigationBarContainer).getByRole('menuitem', {
                    name,
                }).visible
            )
            .ok();
    }

    async verifyLinks(): Promise<void> {
        await t
            .expect(
                within(this.navigationBarContainer).getAllByRole('menuitem')
                    .count
            )
            .eql(1);
        await this.verifyLinkIsDisplayed('Settings');
    }
}
