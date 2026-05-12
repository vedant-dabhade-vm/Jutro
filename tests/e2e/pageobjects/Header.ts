import { t } from 'testcafe';
import { screen, within } from '@testing-library/testcafe';

export default class Header {
    headerContainer: Selector;

    constructor() {
        this.headerContainer = screen.queryByRole('banner');
    }

    async verifyElements(): Promise<void> {
        await t
            .expect(
                within(this.headerContainer()).queryByRole('img', {
                    name: 'Application Logo',
                }).visible
            )
            .ok();
        await t
            .expect(
                within(this.headerContainer()).queryByRole('button', {
                    name: 'Selected language: English',
                }).visible
            )
            .ok();
        await t
            .expect(
                within(this.headerContainer()).queryByRole('button', {
                    name: 'Help',
                }).visible
            )
            .ok();
        await t
            .expect(
                within(this.headerContainer()).queryByRole('button', {
                    name: 'Notification Button',
                }).visible
            )
            .ok();
    }
}
