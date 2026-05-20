import { Flex } from '@jutro/layout';
import { Button, Card } from '@jutro/components';
import { PersonIcon, DirectionsCarIcon, InfoOutlineIcon } from '@jutro/icons';
import { useTranslator } from '@jutro/locale';
import React from 'react';
import type { AutoPolicy } from '../../../Interfaces/personalAutoInterfaces';

import styles from '../PolicySummaryCard.module.scss';
import messages from '../PolicySummaryCard.messages';

interface Props {
    policy: AutoPolicy;
    isExpanded: boolean;
    onToggleExpand: () => void;
}

export const AutoPolicySummaryCard = ({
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
                        {/* COVERAGE + VEHICLE SIDE BY SIDE */}
                        <div className={styles.policySummaryGrid}>
                            {/* COVERAGE DETAILS */}
                            <div>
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
                                                messages.bodilyInjuryLiability
                                            )}
                                        </h4>
                                        <p>
                                            {
                                                policy.coverage
                                                    .bodilyInjuryLiability
                                            }
                                        </p>
                                    </div>
                                    <div>
                                        <h4>
                                            {translator(
                                                messages.personalDamageLiability
                                            )}
                                        </h4>
                                        <p>
                                            {
                                                policy.coverage
                                                    .personalDamageLiability
                                            }
                                        </p>
                                    </div>
                                    {isExpanded && (
                                        <React.Fragment>
                                            <div>
                                                <h4>
                                                    {translator(
                                                        messages.collisionDeductible
                                                    )}
                                                </h4>
                                                <p>
                                                    {
                                                        policy.coverage
                                                            .collisionDeductible
                                                    }
                                                </p>
                                            </div>
                                            <div>
                                                <h4>
                                                    {translator(
                                                        messages.comprehensiveDeductible
                                                    )}
                                                </h4>
                                                <p>
                                                    {
                                                        policy.coverage
                                                            .comprehensiveDeductible
                                                    }
                                                </p>
                                            </div>
                                            <div>
                                                <h4>
                                                    {translator(
                                                        messages.uninsuredMotorist
                                                    )}
                                                </h4>
                                                <p>
                                                    {
                                                        policy.coverage
                                                            .uninsuredMotorist
                                                    }
                                                </p>
                                            </div>
                                        </React.Fragment>
                                    )}
                                </div>
                            </div>
                            {/* VEHICLE INFORMATION */}
                            <div>
                                <div
                                    className={
                                        styles.policyCoverageSummarySectionHeader
                                    }
                                >
                                    <DirectionsCarIcon
                                        className={
                                            styles.policySummarySectionIcon
                                        }
                                    />
                                    <h3>
                                        {translator(
                                            messages.vehicleInformation
                                        )}
                                    </h3>
                                </div>

                                <div className={styles.policySummaryLobGrid}>
                                    <div>
                                        <h4>{translator(messages.vin)}</h4>
                                        <p>{policy.vehicle.vin}</p>
                                    </div>

                                    <div>
                                        <h4>
                                            {translator(messages.licensePlate)}
                                        </h4>
                                        <p>{policy.vehicle.licensePlate}</p>
                                    </div>

                                    <div>
                                        <h4>{translator(messages.vehicle)}</h4>
                                        <p>
                                            {policy.vehicle.year}{' '}
                                            {policy.vehicle.make}{' '}
                                            {policy.vehicle.model}
                                        </p>
                                    </div>

                                    <div>
                                        <h4>
                                            {translator(messages.usageType)}
                                        </h4>
                                        <p>{policy.vehicle.usageType}</p>
                                    </div>

                                    {/* Expanded-only fields */}
                                    {isExpanded && (
                                        <React.Fragment>
                                            <div>
                                                <h4>
                                                    {translator(
                                                        messages.annualMileage
                                                    )}
                                                </h4>
                                                <p>
                                                    {policy.vehicle.annualMileage.toLocaleString()}
                                                    {' miles '}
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
                                                        policy.vehicle
                                                            .ownershipStatus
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
                                                        messages.garagingAddress
                                                    )}
                                                </h4>
                                                <p>
                                                    {
                                                        policy.vehicle
                                                            .garagingAddress
                                                    }
                                                </p>
                                            </div>

                                            {policy.vehicle.priorInsurance && (
                                                <div
                                                    className={
                                                        styles.policySummarySpan2
                                                    }
                                                >
                                                    <h4>
                                                        {translator(
                                                            messages.priorInsurance
                                                        )}
                                                    </h4>
                                                    <p>
                                                        {
                                                            policy.vehicle
                                                                .priorInsurance
                                                        }
                                                    </p>
                                                </div>
                                            )}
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
