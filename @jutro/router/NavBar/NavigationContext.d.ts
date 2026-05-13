export const NavigationContext: import("react").Context<{
    activeRoute: string;
    setActiveRoute: (...args: any[]) => void;
    isCollapsed: boolean;
    expand: (...args: any[]) => void;
    collapse: (...args: any[]) => void;
}>;
