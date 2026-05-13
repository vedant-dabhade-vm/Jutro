/// <reference types="react" />
import { ToastOptions } from 'react-toastify';
import { IntlMessageShape } from '@jutro/prop-types';
import { LinkProps } from '../../internal/Link/LinkLegacy';
export type ToastProps = Pick<ToastOptions, 'autoClose'> & {
    /**
     * Text to display on notification
     */
    message?: IntlMessageShape;
    /**
     * Phrase allowing to set color and appearance of the toast (success, warning, error, info)
     */
    type?: 'info' | 'success' | 'warning' | 'error';
    /**
     * If true, focus will be drawn to the dismiss button on opening even if autoClose={true}
     */
    autoFocus?: boolean;
    /**
     *  Link prop used to navigate the user to an internal or external link
     */
    linkProps?: LinkProps;
    /**
     * Callback called when the notification disappears
     */
    onClosed?: ToastOptions['onClose'];
    /**
     * Toast id
     */
    toastId?: string;
    children?: React.ReactNode;
};
export type ToastTrigger = (props: ToastProps) => void;
