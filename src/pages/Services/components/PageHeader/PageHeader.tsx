import React from 'react';

import messages from './PageHeader.messages';
import styles from './PageHeader.module.scss';

const PageHeader = (): JSX.Element => (
    <div className={styles.pageHeader}>
        <h1>{messages.title.defaultMessage}</h1>
        <p>{messages.subtitle.defaultMessage}</p>
    </div>
);

export default PageHeader;
