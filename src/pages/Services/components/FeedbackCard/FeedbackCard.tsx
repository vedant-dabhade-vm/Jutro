import React, { useState } from 'react';

import messages from './FeedbackCard.messages';
import styles from './FeedbackCard.module.scss';

const TOTAL_STARS = 5;

const FeedbackCard = (): JSX.Element => {
    const [rating, setRating] = useState(4);
    const [hovered, setHovered] = useState(0);

    return (
        <div className={styles.feedbackCard}>
            <h2 className={styles.title}>
                {messages.title.defaultMessage as string}
            </h2>

            <span className={styles.subtitle}>
                {messages.subtitle.defaultMessage as string}
            </span>

            <div className={styles.starsContainer}>
                {Array.from({ length: TOTAL_STARS }, (_, i) => i + 1).map(
                    star => (
                        <button
                            key={star}
                            type="button"
                            className={
                                star <= (hovered || rating)
                                    ? styles.starFilled
                                    : styles.starEmpty
                            }
                            onClick={() => setRating(star)}
                            onMouseEnter={() => setHovered(star)}
                            onMouseLeave={() => setHovered(0)}
                            aria-label={`Rate ${star} out of ${TOTAL_STARS}`}
                        >
                            {'\u2605'}
                        </button>
                    )
                )}
            </div>

            <a href="/" className={styles.feedbackLink}>
                <span className={styles.linkText}>
                    {messages.linkLabel.defaultMessage as string}
                </span>
                <span className={styles.arrowIcon}>{'\u2192'}</span>
            </a>
        </div>
    );
};

export default FeedbackCard;
