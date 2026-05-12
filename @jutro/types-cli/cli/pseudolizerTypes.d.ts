export declare enum PseudoTypesEnum {
    Sherlock = "SHERLOCK",
    Expansion = "EXPANSION",
    Both = "BOTH"
}
export type StrictPseudoType = PseudoTypesEnum.Sherlock | PseudoTypesEnum.Expansion | PseudoTypesEnum.Both;
export type PseudoType = 'sherlock' | 'expansion' | 'both' | StrictPseudoType;
