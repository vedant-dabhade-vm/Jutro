import React from 'react';

import { Button, Card } from '@jutro/components';

import messages from './AccidentGuideCard.messages';
import styles from './AccidentGuideCard.module.scss';

const steps = [
    {
        number: '1',
        title: 'Safety',
        description:
            'Move to a safe area and check for injuries. Call emergency services if needed.',
    },
    {
        number: '2',
        title: 'Gather Info',
        description:
            'Exchange contact and insurance details with other drivers involved.',
    },
    {
        number: '3',
        title: 'Take Photos',
        description:
            'Capture damage, licence plates, and the scene from multiple angles.',
    },
    {
        number: '4',
        title: 'File Claim',
        description:
            'Use our mobile app or call to start your claim process immediately.',
    },
];

const AccidentGuideCard = (): JSX.Element => (
    <Card className={styles.accidentGuideCard}>
        <div className={styles.header}>
            <span className={styles.icon}>{String.fromCharCode(42)}</span>
            <h2 className={styles.title}>{messages.title.defaultMessage}</h2>
        </div>

        <div className={styles.stepsContainer}>
            {steps.map((step, index) => (
                <div key={step.number} className={styles.stepCard}>
                    <div className={styles.stepTop}>
                        <div className={styles.stepNumber}>{step.number}</div>

                        {index !== steps.length - 1 && (
                            <div className={styles.connectorLine} />
                        )}
                    </div>

                    <h4 className={styles.stepTitle}>{step.title}</h4>

                    <span className={styles.stepDescription}>
                        {step.description}
                    </span>
                </div>
            ))}
        </div>

        <div className={styles.footer}>
            <Button
                label={messages.buttonLabel.defaultMessage}
                variant="primary"
                className={styles.claimButton}
            />
        </div>
    </Card>
);

export default AccidentGuideCard;
