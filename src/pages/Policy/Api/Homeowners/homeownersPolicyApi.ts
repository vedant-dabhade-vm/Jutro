// homeowners-policy/api/homeownersPolicyApi.ts
import type { HomeownersPolicy } from '../../Interfaces/homeownersInterfaces';

export const getHomeownersPolicyDetailsApi =
    async (): Promise<HomeownersPolicy> => ({
        policyType: 'Homeowners Policy',
        policyHolder: 'John Smith',
        policyNumber: 'HPA-7749201-01',
        status: 'Active',
        startDate: 'Jan 01, 2026',
        endDate: 'Jan 01, 2027',
        lastUpdated: 'Jan 19, 2026',

        coverage: {
            dwellingCoverage: '$450,000',
            otherStructures: '$45,000',
            personalProperty: '$225,000',
            lossOfUse: '$90,000',
            personalLiability: '$300,000',
            medicalPayments: '$5,000',
        },

        property: {
            address: {
                street: '456 Oak Avenue',
                city: 'Piscataway',
                state: 'NJ',
                zipCode: '08854',
            },
            propertyType: 'Single-Family Home',
            yearBuilt: 2010,
            constructionType: 'Wood Frame',
            roof: {
                type: 'Asphalt Shingle',
                age: 8,
            },
            squareFootage: 2400,
            numberOfStories: 2,
            rooms: {
                bedrooms: 4,
                bathrooms: 3,
            },
            occupancyType: 'Primary Residence',
            ownershipStatus: 'Owned',
            estimatedPropertyValue: '$525,000',
            replacementCost: '$470,000',
            safetyFeatures: [
                'Smoke Detectors',
                'Fire Alarms',
                'Security System',
            ],
            priorClaimsHistory: 'No prior claims reported',
            mortgageLender: 'Wells Fargo Home Mortgage',
        },
    });
