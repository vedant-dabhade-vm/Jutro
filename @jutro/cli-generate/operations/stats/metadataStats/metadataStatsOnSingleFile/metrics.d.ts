import { ActionFunctionType } from '@jutro/types-cli';
declare const metrics: () => {
    section: string;
    filterValue?: ((object: Record<string, string> | string) => string | boolean | undefined) | undefined;
    filterKey?: ((key: string) => boolean) | undefined;
    actions: ActionFunctionType[];
}[];
export { metrics };
