import { type IntlMessageShape } from '@jutro/prop-types';
export type StateMessages = {
    error?: IntlMessageShape[];
};
export type StateMessagesProps = {
    stateMessages?: StateMessages;
};
export type FieldMessageProps = {
    id: string;
    fieldMessages: IntlMessageShape[];
};
