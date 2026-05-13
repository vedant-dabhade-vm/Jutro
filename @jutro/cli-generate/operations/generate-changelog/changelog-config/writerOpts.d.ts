import { Commit } from 'conventional-commits-parser';
declare const writerOpts: {
    transform: (commit: Commit) => Commit | false;
    groupBy: string;
    commitGroupsSort: string;
    commitsSort: string[];
    noteGroupsSort: string;
    notesSort: any;
    mainTemplate: string;
    headerPartial: string;
    commitPartial: string;
    footerPartial: string;
};
export default writerOpts;
