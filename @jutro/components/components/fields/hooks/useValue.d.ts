import { FieldOnChangeProp } from '../internal/InputGeneric/types';
export declare const useValue: <TEvent, TValue, TParsedValue, TOptions extends Record<string, unknown> | undefined = undefined>({ initialValue, value: valueProp, onChange: onChangeProp, accessor, }: {
    initialValue: TValue;
    value?: TValue | undefined;
    onChange?: FieldOnChangeProp<TEvent, TParsedValue, TOptions> | undefined;
    accessor: (event: TEvent, value: TParsedValue, options?: TOptions | undefined) => TValue;
}) => {
    value: TValue;
    onChange: FieldOnChangeProp<TEvent, TParsedValue, TOptions>;
};
