import type { MutableRefObject, ReactNode } from 'react';
import type { BreakpointConsumerProps } from '@jutro/layout';
import { IntlMessageShape } from '@jutro/prop-types';
type ActionType = 'keep_changes' | 'discard_changes';
export declare const KEEP_CHANGES: ActionType;
export declare const DISCARD_CHANGES: ActionType;
export type ModalMessages = {
    title?: IntlMessageShape;
    notification?: IntlMessageShape;
    discardChanges?: IntlMessageShape;
    keepChanges?: IntlMessageShape;
};
type QuickViewBaseProps = {
    children?: ReactNode;
    /**
     * If set to 'true', QuickView is shown
     */
    show: boolean;
    /**
     * Callback triggered when QuickView visibility changes
     */
    onShowChange: (args: {
        show: boolean;
        actionType?: ActionType;
    }) => void;
    /**
     * Defines if the QuickView panel should be closed on 'esc' key press
     */
    closeOnEsc?: boolean;
    /**
     * Defines where should browser's focus move after opening the panel
     * 'panel' - panel itself will be focused
     * 'element' - first interactive element within panel will be focused
     * 'unchanged' - focus will not change
     */
    focusAfterRender?: 'panel' | 'element' | 'unchanged';
    /**
     * Defines if QuickView overlay should be rendered when the panel is opened
     */
    useOverlay?: boolean;
    /**
     * Defines if the QuickView panel should be closed when overlay has been clicked
     */
    closeOnOverlayClick?: boolean;
    /**
     * Allows customizing QuickView overlay styles
     */
    className?: string;
    /**
     * Allows customizing QuickView overlay styles
     */
    overlayClassName?: string | string[];
    /**
     * If set to 'true', QuickView will ask for confirmation before beeing closed
     */
    confirmClose?: boolean;
    /**
     * If set to 'true', opening QuickView will not collapse right sidebar
     * This prop only takes effect while using QuickView inside floorplan with right sidebar visible
     */
    keepRightSideBarOpen?: boolean;
    /**
     * Message props for confirmation modal displayed before quick view is closed
     */
    confirmationModalMessages?: ModalMessages;
    /**
     * Message props for confirmation modal displayed before route is changed
     */
    routerPromptMessages?: ModalMessages;
    /**
     * Reference of the dialog wrapper element. Use it when you need to access the dialog wrapper.
     * If not provided it will be provided internally.
     */
    dialogRef?: React.RefObject<HTMLDivElement>;
};
export type QuickViewProps = BreakpointConsumerProps<QuickViewBaseProps>;
export type QuickViewWrapperProps = Omit<QuickViewProps, 'onClose'> & Omit<VisibilityObserver, 'setPreviousFocus'> & {
    id: string;
} & {
    children?: React.ReactNode;
};
export type RegisteredView = {
    id: string;
    show: boolean;
    onClose: (ignoreConfirmation?: boolean) => Promise<{
        shouldClose: boolean;
        afterClose?: () => void;
    }>;
    onOpen: (stateToUpdate: 'internal' | 'external') => void;
};
export type RegisterFunc = (args: RegisteredView) => void;
export type UnregisterFunc = (id: QuickViewWrapperProps['id']) => void;
export type OpenFunc = (id: QuickViewWrapperProps['id']) => void;
export type CloseFunc = (id: QuickViewWrapperProps['id'], ignoreConfirmation?: boolean) => void;
export type VisibilityManager = {
    register: RegisterFunc;
    unregister: UnregisterFunc;
    open: OpenFunc;
    close: CloseFunc;
};
export type VisibilityObserver = {
    show: boolean;
    onClose: (ignoreConfirmation?: boolean) => void;
    setPreviousFocus: (element: HTMLElement) => void;
    focusPreviousElement: () => void;
};
export type QuickViewContainerContextValue = (element: HTMLElement | null) => void;
export type Styles = {
    top: number;
    right: number;
    width: number;
    totalHeight: number;
    visibleHeight: number;
};
export type QuickViewContextValue = {
    className?: string;
    containerRef: MutableRefObject<HTMLElement | null>;
} & VisibilityManager;
export {};
