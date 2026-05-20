import { Button, Card } from '@jutro/components';

import {
    AccountBoxIcon,
    EditIcon,
} from '@jutro/icons';

import { useTranslator } from '@jutro/locale';

import React, { useState } from 'react';

import { EditContactModal } from '../EditContactModal/EditContactModal';

import messages from './ContactDetailsCard.messages';

import styles from './ContactDetailsCard.module.scss';

export const ContactDetailsCard = (): JSX.Element => {
    const translator = useTranslator();

    const [isEditModalOpen, setIsEditModalOpen] = useState(false);

    const handleEdit = (): void => {
        setIsEditModalOpen(true);
    };

    const handleCloseModal = (): void => {
        setIsEditModalOpen(false);
    };

    return (
        <React.Fragment>
            <Card
                id={ContactDetailsCard.name}
                isPanel
                fullWidth
                className={styles.card}
            >
                <div className={styles.header}>
                    <div className={styles.titleWrapper}>
                        <AccountBoxIcon
                            className={styles.contactIcon}
                        />

                        <div className={styles.cardTitle}>
                            {translator(
                                messages.contactDetailsTitle
                            )}
                        </div>
                    </div>

                    <Button
                        className={styles.editButton}
                        label=""
                        icon={EditIcon}
                        hideLabel
                        variant="neutral"
                        onClick={handleEdit}
                    />
                </div>

                <div className={styles.content}>
                    <div className={styles.field}>
                        <div className={styles.label}>
                            {translator(messages.emailLabel)}
                        </div>

                        <div className={styles.value}>
                            {translator(messages.emailValue)}
                        </div>
                    </div>

                    <div className={styles.field}>
                        <div className={styles.label}>
                            {translator(
                                messages.primaryPhoneLabel
                            )}
                        </div>

                        <div className={styles.value}>
                            {translator(
                                messages.primaryPhoneValue
                            )}
                        </div>
                    </div>

                    <div className={styles.field}>
                        <div className={styles.label}>
                            {translator(messages.addressLabel)}
                        </div>

                        <div className={styles.value}>
                            {translator(messages.addressValue)}
                        </div>
                    </div>

                    <div className={styles.field}>
                        <div className={styles.label}>
                            {translator(
                                messages.preferredCommunicationLabel
                            )}
                        </div>

                        <div className={styles.value}>
                            {translator(
                                messages.preferredCommunicationValue
                            )}
                        </div>
                    </div>
                </div>
            </Card>

       

            <EditContactModal
                isOpen={isEditModalOpen}
                onClose={handleCloseModal}
            />
      </React.Fragment>
    );
};