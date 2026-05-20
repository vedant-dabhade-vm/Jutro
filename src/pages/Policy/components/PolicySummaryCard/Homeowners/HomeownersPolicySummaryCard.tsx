import { Flex } from '@jutro/layout';
import { Button, Card } from '@jutro/components';
import { PersonIcon, HomeIcon, InfoOutlineIcon } from '@jutro/icons';
import { useTranslator } from '@jutro/locale';

import React from 'react';
import type { HomeownersPolicy } from '../../../Interfaces/homeownersInterfaces';

import styles from '../PolicySummaryCard.module.scss';
import messages from '../PolicySummaryCard.messages';

interface Props {
    policy: HomeownersPolicy;
    isExpanded: boolean;
    onToggleExpand: () => void;
}

export const HomeownersPolicySummaryCard = ({
    policy,
    isExpanded,
    onToggleExpand,
}: Props): JSX.Element => {
    const translator = useTranslator();

    return (
        <Flex direction="column">
            <Card>
                <div className={styles.policySummaryCardContent}>
                    <div className={styles.policySummaryHeader}>
                        <h3>{translator(messages.policySummary)}</h3>
                    </div>

                    <div className={styles.policySummaryBodyWrapper}>
                        {/* COVERAGE + PROPERTY SIDE BY SIDE */}
                        <div className={styles.policySummaryGrid}>
                            {/* COVERAGE DETAILS */}
                            <div className={styles.textFormat}>
                                <div
                                    className={
                                        styles.policyCoverageSummarySectionHeader
                                    }
                                >
                                    <PersonIcon
                                        className={
                                            styles.policySummarySectionIcon
                                        }
                                    />
                                    <h3>
                                        {translator(messages.coverageDetails)}
                                    </h3>
                                </div>

                                <div
                                    className={styles.policySummaryCoverageList}
                                >
                                    <div>
                                        <h4>
                                            {translator(
                                                messages.dwellingCoverage
                                            )}
                                        </h4>
                                        <p>
                                            {policy.coverage.dwellingCoverage}
                                        </p>
                                    </div>

                                    <div>
                                        <h4>
                                            {translator(
                                                messages.otherStructures
                                            )}
                                        </h4>
                                        <p>{policy.coverage.otherStructures}</p>
                                    </div>
                                    {isExpanded && (
                                        <React.Fragment>
                                            <div>
                                                <h4>
                                                    {translator(
                                                        messages.personalProperty
                                                    )}
                                                </h4>
                                                <p>
                                                    {
                                                        policy.coverage
                                                            .personalProperty
                                                    }
                                                </p>
                                            </div>
                                            <div>
                                                <h4>
                                                    {translator(
                                                        messages.lossOfUse
                                                    )}
                                                </h4>
                                                <p>
                                                    {policy.coverage.lossOfUse}
                                                </p>
                                            </div>
                                            <div>
                                                <h4>
                                                    {translator(
                                                        messages.personalLiability
                                                    )}
                                                </h4>
                                                <p>
                                                    {
                                                        policy.coverage
                                                            .personalLiability
                                                    }
                                                </p>
                                            </div>
                                            <div>
                                                <h4>
                                                    {translator(
                                                        messages.medicalPayments
                                                    )}
                                                </h4>
                                                <p>
                                                    {
                                                        policy.coverage
                                                            .medicalPayments
                                                    }
                                                </p>
                                            </div>
                                        </React.Fragment>
                                    )}
                                </div>
                            </div>

                            {/* PROPERTY INFORMATION */}
                            <div>
                                <div
                                    className={
                                        styles.policyCoverageSummarySectionHeader
                                    }
                                >
                                    <HomeIcon
                                        className={
                                            styles.policySummarySectionIcon
                                        }
                                    />
                                    <h3>
                                        {translator(
                                            messages.propertyInformation
                                        )}
                                    </h3>
                                </div>

                                <div className={styles.policySummaryLobGrid}>
                                    <div>
                                        <h4>{translator(messages.property)}</h4>
                                        <p>
                                            {policy.property.address.street}
                                            {', '}
                                            {policy.property.address.city}
                                            {', '}
                                            {policy.property.address.state}
                                            {', '}
                                            {policy.property.address.zipCode}
                                        </p>
                                    </div>

                                    <div>
                                        <h4>
                                            {translator(messages.propertyType)}
                                        </h4>
                                        <p>{policy.property.propertyType}</p>
                                    </div>

                                    <div>
                                        <h4>
                                            {translator(messages.yearBuilt)}
                                        </h4>
                                        <p>{policy.property.yearBuilt}</p>
                                    </div>

                                    <div>
                                        <h4>
                                            {translator(messages.squareFootage)}
                                        </h4>
                                        <p>
                                            {policy.property.squareFootage.toLocaleString()}
                                            {' sqft '}
                                        </p>
                                    </div>

                                    {/* EXPANDED FIELDS */}
                                    {isExpanded && (
                                        <React.Fragment>
                                            <div>
                                                <h4>
                                                    {translator(
                                                        messages.constructionType
                                                    )}
                                                </h4>
                                                <p>
                                                    {
                                                        policy.property
                                                            .constructionType
                                                    }
                                                </p>
                                            </div>

                                            <div>
                                                <h4>
                                                    {translator(messages.roof)}
                                                </h4>
                                                <p>
                                                    {policy.property.roof.type}
                                                    {' ( '}
                                                    {policy.property.roof.age}
                                                    {' yrs) '}
                                                </p>
                                            </div>

                                            <div>
                                                <h4>
                                                    {translator(
                                                        messages.ownershipStatus
                                                    )}
                                                </h4>
                                                <p>
                                                    {
                                                        policy.property
                                                            .ownershipStatus
                                                    }
                                                </p>
                                            </div>

                                            <div>
                                                <h4>
                                                    {translator(
                                                        messages.occupancyType
                                                    )}
                                                </h4>
                                                <p>
                                                    {
                                                        policy.property
                                                            .occupancyType
                                                    }
                                                </p>
                                            </div>

                                            <div>
                                                <h4>
                                                    {translator(
                                                        messages.estimatedPropertyValue
                                                    )}
                                                </h4>
                                                <p>
                                                    {
                                                        policy.property
                                                            .estimatedPropertyValue
                                                    }
                                                </p>
                                            </div>

                                            <div>
                                                <h4>
                                                    {translator(
                                                        messages.replacementCost
                                                    )}
                                                </h4>
                                                <p>
                                                    {
                                                        policy.property
                                                            .replacementCost
                                                    }
                                                </p>
                                            </div>

                                            <div
                                                className={
                                                    styles.policySummarySpan2
                                                }
                                            >
                                                <h4>
                                                    {translator(
                                                        messages.safetyFeatures
                                                    )}
                                                </h4>
                                                <p>
                                                    {policy.property.safetyFeatures.join(
                                                        ', '
                                                    )}
                                                </p>
                                            </div>

                                            <div
                                                className={
                                                    styles.policySummarySpan2
                                                }
                                            >
                                                <h4>
                                                    {translator(
                                                        messages.priorClaimsHistory
                                                    )}
                                                </h4>
                                                <p>
                                                    {
                                                        policy.property
                                                            .priorClaimsHistory
                                                    }
                                                </p>
                                            </div>

                                            <div
                                                className={
                                                    styles.policySummarySpan2
                                                }
                                            >
                                                <h4>
                                                    {translator(
                                                        messages.mortgageLender
                                                    )}
                                                </h4>
                                                <p>
                                                    {
                                                        policy.property
                                                            .mortgageLender
                                                    }
                                                </p>
                                            </div>
                                        </React.Fragment>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* EXPAND / COLLAPSE CTA */}
                    <div className={styles.policySummaryFooter}>
                        <div className={styles.policySummaryUpdate}>
                            <InfoOutlineIcon />
                            <h5>
                                {translator(messages.coverageLastUpdated)}{' '}
                                {policy.lastUpdated}
                            </h5>
                        </div>
                        <Button
                            variant="tertiary"
                            label={
                                isExpanded
                                    ? translator(messages.hidePolicyTerms)
                                    : translator(messages.showPolicyTerms)
                            }
                            className={styles.policySummaryToggle}
                            onClick={onToggleExpand}
                        />
                    </div>
                </div>
            </Card>
        </Flex>
    );
};
