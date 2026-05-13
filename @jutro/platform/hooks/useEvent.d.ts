/**
 * A Hook to define an event handler with an always-stable function identity.
 * DO NOT USE IT DURING RENDER. Event handlers wrapped in useEvent will throw if called during render in the future implementations.
 * If you need s stable identity for render, consider `useCallback` instead
 * @see https://github.com/reactjs/rfcs/blob/useevent/text/0000-useevent.md
 * @example
 * const Chat = () => {
 *     const [text, setText] = useState('');
 *     const onClick = useEvent(() => {
 *         sendMessage(text);
 *     });
 *
 *     return <SendButton onClick={onClick} />;
 * }
 */
export declare const useEvent: <T extends (...args: any[]) => unknown>(handler: T) => T;
