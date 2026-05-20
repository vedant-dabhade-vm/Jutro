import {
    Button,
    Card,
} from '@jutro/components';

import {
    EditIcon,
    PersonIcon,
} from '@jutro/icons';

import { useTranslator } from '@jutro/locale';
import React, { useState } from 'react';

import { EditProfileModal } from '../EditProfileModal/EditProfileModal';

import messages from './PersonalDetailsCard.messages';
import styles from './PersonalDetailsCard.module.scss';

export const PersonalDetailsCard = (): JSX.Element => {
    const translator = useTranslator();

    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleEdit = (): void => {
        setIsModalOpen(true);
    };

    const handleCloseModal = (): void => {
        setIsModalOpen(false);
    };

    return (
     <React.Fragment>
            <Card
                id={PersonalDetailsCard.name}
                isPanel
                fullWidth
                className={styles.card}
            >
                <div className={styles.header}>
                    <div className={styles.titleWrapper}>
                        <PersonIcon className={styles.personIcon} />

                        <div className={styles.cardTitle}>
                            {translator(messages.personalDetailsTitle)}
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
                            {translator(messages.fullNameLabel)}
                        </div>

                        <div className={styles.value}>
                            {translator(messages.fullNameValue)}
                        </div>
                    </div>

                    <div className={styles.field}>
                        <div className={styles.label}>
                            {translator(messages.dateOfBirthLabel)}
                        </div>

                        <div className={styles.value}>
                            {translator(messages.dateOfBirthValue)}
                        </div>
                    </div>

                    <div className={styles.field}>
                        <div className={styles.label}>
                            {translator(messages.genderLabel)}
                        </div>

                        <div className={styles.value}>
                            {translator(messages.genderValue)}
                        </div>
                    </div>

                    <div className={styles.field}>
                        <div className={styles.label}>
                            {translator(messages.maritalStatusLabel)}
                        </div>

                        <div className={styles.value}>
                            {translator(messages.maritalStatusValue)}
                        </div>
                    </div>
                </div>
            </Card>

            <EditProfileModal
                isOpen={isModalOpen}
                onClose={handleCloseModal}
            />
      </React.Fragment>
    );
};