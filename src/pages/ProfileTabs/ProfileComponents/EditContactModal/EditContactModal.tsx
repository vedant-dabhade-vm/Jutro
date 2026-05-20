import React, { useState } from 'react';

import {
    Button,
    ModalNext,
    Select,
    SelectOption,
    TextInput,
} from '@jutro/components';

import { KeyboardBackspaceIcon } from '@jutro/icons';

import { useTranslator } from '@jutro/locale';

import messages from './EditContactModal.messages';

import styles from './EditContactModal.module.scss';

type Props = {
    isOpen: boolean;
    onClose: () => void;
};

export const EditContactModal = ({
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
                            {'X'}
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
                                    messages.phone
                                )}
                                required
                                initialValue="(212) 555-7890"
                            />

                            <TextInput
                                label={translator(
                                    messages.emailAddress
                                )}
                                required
                                initialValue="john.smith@gmail.com"
                            />

                            <TextInput
                                label={translator(
                                    messages.streetAddress
                                )}
                                required
                                initialValue="742 Evergreen Terrace"
                            />

                            <TextInput
                                label={translator(
                                    messages.apartment
                                )}
                                initialValue="4B"
                            />

                            <TextInput
                                label={translator(
                                    messages.city
                                )}
                                required
                                initialValue="New York"
                            />

                            <Select
                                label={translator(
                                    messages.state
                                )}
                                required
                                initialValue={{
                                    id: 'ny',
                                    label:
                                        'Select your state',
                                }}
                            >
                                <SelectOption
                                    value={{
                                        id: 'ny',
                                        label: 'New York',
                                    }}
                                />

                                <SelectOption
                                    value={{
                                        id: 'ca',
                                        label:
                                            'California',
                                    }}
                                />

                                <SelectOption
                                    value={{
                                        id: 'tx',
                                        label: 'Texas',
                                    }}
                                />
                            </Select>

                            <TextInput
                                label={translator(
                                    messages.zipCode
                                )}
                                required
                                initialValue="10001"
                            />

                            <TextInput
                                label={translator(
                                    messages.country
                                )}
                                required
                                initialValue="USA"
                            />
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
                                'Are you sure you want to save these changes?'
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