import React, { useState } from 'react';

import {
    Button,
    ModalNext,
    Select,
    SelectOption,
    TextInput,
} from '@jutro/components';

import { DatePicker } from '@jutro/components/new';

import { KeyboardBackspaceIcon } from '@jutro/icons';

import { useTranslator } from '@jutro/locale';

import messages from './EditProfileModal.messages';

import styles from './EditProfileModal.module.scss';

type Props = {
    isOpen: boolean;
    onClose: () => void;
};

export const EditProfileModal = ({
    isOpen,
    onClose,
}: Props): JSX.Element | null => {
    const translator = useTranslator();

    const [showConfirmation, setShowConfirmation] =
        useState(false);

    if (!isOpen) {
        return null;
    }

    const handleSaveClick = (): void => {
        setShowConfirmation(true);
    };

    const handleConfirmSave = (): void => {
        setShowConfirmation(false);

        onClose();
    };

    const handleCancelConfirmation = (): void => {
        setShowConfirmation(false);
    };

    return (
        <React.Fragment>
            <ModalNext
                isOpen
                className={styles.modal}
                onRequestClose={onClose}
                shouldCloseOnOverlayClick
            >
                <div className={styles.container}>
                    <div className={styles.header}>
                        <div className={styles.headerLeft}>
                            <KeyboardBackspaceIcon
                                className={styles.backIcon}
                                onClick={onClose}
                            />

                            <div
                                className={
                                    styles.headerTitle
                                }
                            >
                                {translator(messages.title)}
                            </div>
                        </div>

                        <button
                            type="button"
                            className={
                                styles.closeButton
                            }
                            onClick={onClose}
                        >
                            {'x'}
                        </button>
                    </div>

                    <div className={styles.content}>
                        <div
                            className={
                                styles.profileSection
                            }
                        >
                            <div
                                className={
                                    styles.profileName
                                }
                            >
                                {'John Michael Smith'}
                            </div>

                            <div
                                className={
                                    styles.profileSubtitle
                                }
                            >
                                {translator(
                                    messages.policyholderSince
                                )}
                            </div>
                        </div>

                        <div className={styles.formGrid}>
                            <TextInput
                                label={translator(
                                    messages.firstName
                                )}
                                required
                                initialValue="John"
                            />

                            <TextInput
                                label={translator(
                                    messages.middleName
                                )}
                                initialValue="Michael"
                            />

                            <TextInput
                                label={translator(
                                    messages.lastName
                                )}
                                required
                                initialValue="Smith"
                            />

                            <DatePicker
                                label={translator(
                                    messages.dateOfBirth
                                )}
                                required
                                initialValue={{
                                    day: 15,
                                    month: 6,
                                    year: 1995,
                                }}
                            />

                            <Select
                                label={translator(
                                    messages.gender
                                )}
                                required
                                initialValue={{
                                    id: 'male',
                                    label: 'Male',
                                }}
                            >
                                <SelectOption
                                    value={{
                                        id: 'male',
                                        label: 'Male',
                                    }}
                                />

                                <SelectOption
                                    value={{
                                        id: 'female',
                                        label: 'Female',
                                    }}
                                />
                            </Select>

                            <Select
                                label={translator(
                                    messages.maritalStatus
                                )}
                                required
                                initialValue={{
                                    id: 'single',
                                    label: 'Single',
                                }}
                            >
                                <SelectOption
                                    value={{
                                        id: 'single',
                                        label: 'Single',
                                    }}
                                />

                                <SelectOption
                                    value={{
                                        id: 'married',
                                        label: 'Married',
                                    }}
                                />
                            </Select>

                            <TextInput
                                label={translator(
                                    messages.occupation
                                )}
                                required
                                initialValue="Software Engineer"
                            />

                            <Select
                                label={translator(
                                    messages.employmentStatus
                                )}
                                required
                                initialValue={{
                                    id: 'employed',
                                    label: 'Employed',
                                }}
                            >
                                <SelectOption
                                    value={{
                                        id: 'employed',
                                        label: 'Employed',
                                    }}
                                />

                                <SelectOption
                                    value={{
                                        id:
                                            'self-employed',
                                        label:
                                            'Self Employed',
                                    }}
                                />
                            </Select>

                            <Select
                                label={translator(
                                    messages.preferredLanguage
                                )}
                                required
                                initialValue={{
                                    id: 'english',
                                    label: 'English',
                                }}
                            >
                                <SelectOption
                                    value={{
                                        id: 'english',
                                        label: 'English',
                                    }}
                                />

                                <SelectOption
                                    value={{
                                        id: 'spanish',
                                        label: 'Spanish',
                                    }}
                                />
                            </Select>
                        </div>
                    </div>

                    <div className={styles.footer}>
                        <Button
                            className={
                                styles.cancelButton
                            }
                            label={translator(
                                messages.cancel
                            )}
                            variant="secondary"
                            onClick={onClose}
                        />

                        <Button
                            className={
                                styles.saveButton
                            }
                            label={translator(
                                messages.saveChanges
                            )}
                            variant="primary"
                            onClick={handleSaveClick}
                        />
                    </div>
                </div>
            </ModalNext>

            {showConfirmation && (
                <ModalNext
                    isOpen
                    className={
                        styles.confirmationModal
                    }
                    onRequestClose={
                        handleCancelConfirmation
                    }
                >
                    <div
                        className={
                            styles.confirmationContainer
                        }
                    >
                        <div
                            className={
                                styles.confirmationTitle
                            }
                        >
                            {'Confirm Changes'}
                        </div>

                        <div
                            className={
                                styles.confirmationText
                            }
                        >
                            {
                                'Are you sure you want to save these profile changes?'
                            }
                        </div>

                        <div
                            className={
                                styles.confirmationFooter
                            }
                        >
                            <Button
                                label="Cancel"
                                variant="secondary"
                                onClick={
                                    handleCancelConfirmation
                                }
                            />

                            <Button
                                label="Confirm"
                                variant="primary"
                                onClick={
                                    handleConfirmSave
                                }
                            />
                        </div>
                    </div>
                </ModalNext>
            )}
        </React.Fragment>
    );
};