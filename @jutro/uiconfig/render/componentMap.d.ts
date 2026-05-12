/**
 * Maps a named datatype to a corresponding field component (and optional props)
 *
 * @param {string} datatype - The name of the data type to look up
 * @param {boolean} [useDefault=true] - Flag indicating whether to return the default component type for string if the datatype is missing
 * @returns {object|null} - The data field component or null
 */
export function resolveComponentFromDatatype(datatype: string, useDefault?: boolean | undefined): object | null;
/**
 * Maps a named component to actual component class (and optional props)
 * Useful for json configuration definitions
 *
 * @param {string} name - The name of the component to look up
 * @returns {{ component: any }|undefined} - The named component or undefined
 */
export function resolveComponentFromName(name: string): {
    component: any;
} | undefined;
/**
 * Overrides simpleDatatypeComponentMap components classes with specified
 * component classes in componentMap.
 *
 * Merges new Components types into simpleNamedComponentMap
 *
 * @param {object} componentMap - json representation of component overrides
 * @param {object} components - object containing references to new component class definitions
 */
export function setComponentMapOverrides(componentMap: object, components: object): void;
/**
 * Merges the simpleNamedComponentMaps with the new component maps provided
 *
 * @param {object} componentMapOverrides - json representation of component overrides
 */
export function setSimpleNamedComponentMapOverrides(componentMapOverrides: object): void;
/**
 * Append new components to simpleNamedComponentMaps
 *
 * @param {object} componentsMap - json representation of new components map
 */
export function appendSimpleNamedComponentMap(componentsMap: object): void;
/**
 * Merges the simpleDatatypeComponentMap with the new component maps provided
 *
 * @param {object} componentMapOverrides - json representation of component overrides
 */
export function setSimpleDatatypeComponentMapOverrides(componentMapOverrides: object): void;
/**
 * Append new components to appendSimpleDatatypeComponentMap
 *
 * @param {object} componentsMap - json representation of new components map
 */
export function appendSimpleDatatypeComponentMap(componentsMap: object): void;
export namespace simpleDatatypeComponentMap {
    namespace boolean {
        export { ToggleField as component };
    }
    namespace date {
        export { DateField as component };
    }
    namespace year {
        export { YearField as component };
    }
    namespace yesno {
        export { ToggleField as component };
    }
}
export namespace simpleNamedComponentMap {
    export namespace AsyncLink {
        export { AsyncLink as component };
    }
    export namespace Avatar {
        export { Avatar as component };
    }
    export namespace Badge {
        export { Badge as component };
    }
    export namespace Breadcrumb {
        export { Breadcrumb as component };
    }
    export namespace Toggle {
        export { ToggleField as component };
    }
    export namespace Card {
        export { Card as component };
    }
    export namespace ClickableCard {
        export { ClickableCard as component };
    }
    export namespace Chevron {
        export { Chevron as component };
    }
    export namespace CurrencyValue {
        export { CurrencyValue as component };
    }
    export namespace DateValue {
        export { DateValue as component };
    }
    export namespace DropdownMenu {
        export { DropdownMenu as component };
    }
    export namespace DropdownMenuAvatar {
        export { DropdownMenuAvatar as component };
    }
    export namespace DropdownMenuButton {
        export { DropdownMenuButton as component };
    }
    export namespace DropdownMenuHeader {
        export { DropdownMenuHeader as component };
    }
    export namespace DropdownMenuLink {
        export { DropdownMenuLink as component };
    }
    export namespace DropdownMenuSeparator {
        export { DropdownMenuSeparator as component };
    }
    export namespace FieldIcon {
        export { FieldIcon as component };
    }
    export namespace FieldValue {
        export { FieldValue as component };
    }
    export namespace Flex {
        export { Flex as component };
    }
    export namespace FlexItem {
        export { FlexItem as component };
    }
    export namespace FormattedCurrency {
        export { FormattedCurrency as component };
    }
    export namespace FormattedDate {
        export { FormattedDate as component };
    }
    export namespace FormattedDateRange {
        export { FormattedDateRange as component };
    }
    export namespace FormattedNumber {
        export { FormattedNumber as component };
    }
    export namespace Fragment {
        const component: React.ExoticComponent<{
            children?: React.ReactNode;
        }>;
    }
    export namespace Grid {
        export { Grid as component };
    }
    export namespace GridItem {
        export { GridItem as component };
    }
    export namespace GridLayout {
        export { GridLayout as component };
    }
    export namespace ColumnsLayout {
        export { ColumnsLayout as component };
    }
    export namespace SingleColumnLayout {
        export { SingleColumnLayout as component };
    }
    export namespace OneToOneColumnLayout {
        export { OneToOneColumnLayout as component };
    }
    export namespace TwoToOneColumnLayout {
        export { TwoToOneColumnLayout as component };
    }
    export namespace Icon {
        export { Icon as component };
    }
    export namespace Image {
        export { Image as component };
    }
    export namespace InfoLabel {
        export { InfoLabel as component };
    }
    export namespace InlineNotification {
        export { InlineNotification as component };
    }
    export namespace InputMask {
        export { InputMaskField as component };
    }
    export namespace Link {
        export { Link as component };
    }
    export namespace Loader {
        export { Loader as component };
    }
    export namespace Lookup {
        export { LookupField as component };
    }
    export namespace GlobalizationChooser {
        export { GlobalizationChooser as component };
    }
    export namespace NotificationAction {
        export { NotificationAction as component };
    }
    export namespace NumberValue {
        export { NumberValue as component };
    }
    export namespace Stepper {
        export { StepperField as component };
    }
    export namespace StepperField_1 {
        export { StepperField as component };
    }
    export { StepperField_1 as StepperField };
    export namespace Switch {
        export { SwitchField as component };
    }
    export namespace Slider {
        export { Slider as component };
    }
    export namespace TabSet {
        export { TabSet as component };
    }
    export namespace Tab {
        export { Tab as component };
    }
    export namespace ThemeChooser {
        export { ThemeChooser as component };
    }
    export namespace TreeNode {
        export { TreeNode as component };
    }
    export namespace TreeView {
        export { TreeView as component };
    }
    export namespace Date {
        export { DateField as component };
    }
    export namespace DateTime {
        export { DateTimeField as component };
    }
    export namespace DateTimeZone {
        export { DateTimeZoneField as component };
    }
    export namespace Year {
        export { YearField as component };
    }
    export namespace TopNavigation {
        export { TopNavigation as component };
    }
    export namespace SideNavigation {
        export { SideNavigation as component };
    }
    export namespace InlineLoader {
        export { InlineLoader as component };
    }
    export namespace IFrame {
        export { IFrame as component };
    }
    export namespace IntlElement {
        export { IntlElement as component };
    }
    export namespace Tag {
        export { Tag as component };
    }
    export namespace TagCollection {
        export { TagCollection as component };
    }
    export namespace SimpleProgressBar {
        export { SimpleProgressBar as component };
    }
    export namespace PhaseProgressBar {
        export { PhaseProgressBar as component };
    }
    export namespace StepProgressBar {
        export { StepProgressBar as component };
    }
    export namespace DateRange {
        export { DateRangeField as component };
    }
    export namespace ErrorBoundary {
        export { ErrorBoundary as component };
    }
    export namespace FormattedPhoneNumber {
        export { FormattedPhoneNumber as component };
    }
    export namespace PhoneNumberValue {
        export { PhoneNumberValue as component };
    }
    export namespace LanguageSelector {
        export { LanguageSelector as component };
    }
    export namespace SimpleDate {
        export { SimpleDateField as component };
    }
    export namespace SimpleMonthYear {
        export { SimpleMonthYearField as component };
    }
    export namespace MonthYear {
        export { MonthYearField as component };
    }
}
export const lowercaseSimpleNamedComponentMap: {};
import { ToggleField } from "@jutro/components";
import { DateField } from "@jutro/components";
import { YearField } from "@jutro/components";
import { AsyncLink as AsyncLink_1 } from "@jutro/router";
import { Avatar as Avatar_1 } from "@jutro/components";
import { Badge as Badge_1 } from "@jutro/components";
import { Breadcrumb as Breadcrumb_1 } from "@jutro/router";
import { Card as Card_1 } from "@jutro/components";
import { ClickableCard as ClickableCard_1 } from "@jutro/components";
import { Chevron as Chevron_1 } from "@jutro/components";
import { CurrencyValue as CurrencyValue_1 } from "@jutro/components";
import { DateValue as DateValue_1 } from "@jutro/components";
import { DropdownMenu as DropdownMenu_1 } from "@jutro/components";
import { DropdownMenuAvatar as DropdownMenuAvatar_1 } from "@jutro/components";
import { DropdownMenuButton as DropdownMenuButton_1 } from "@jutro/components";
import { DropdownMenuHeader as DropdownMenuHeader_1 } from "@jutro/components";
import { DropdownMenuLink as DropdownMenuLink_1 } from "@jutro/router";
import { DropdownMenuSeparator as DropdownMenuSeparator_1 } from "@jutro/components";
import { FieldIcon as FieldIcon_1 } from "@jutro/components";
import { FieldValue as FieldValue_1 } from "@jutro/components";
import { Flex as Flex_1 } from "@jutro/layout";
import { FlexItem as FlexItem_1 } from "@jutro/layout";
import { FormattedCurrency as FormattedCurrency_1 } from "@jutro/components";
import { FormattedDate as FormattedDate_1 } from "@jutro/components";
import { FormattedDateRange as FormattedDateRange_1 } from "@jutro/components";
import { FormattedNumber as FormattedNumber_1 } from "@jutro/components";
import React from "react";
import { Grid as Grid_1 } from "@jutro/layout";
import { GridItem as GridItem_1 } from "@jutro/layout";
import { GridLayout as GridLayout_1 } from "@jutro/layout";
import { ColumnsLayout as ColumnsLayout_1 } from "@jutro/layout";
import { SingleColumnLayout as SingleColumnLayout_1 } from "@jutro/components";
import { OneToOneColumnLayout as OneToOneColumnLayout_1 } from "@jutro/components";
import { TwoToOneColumnLayout as TwoToOneColumnLayout_1 } from "@jutro/components";
import { Icon as Icon_1 } from "@jutro/components";
import { Image as Image_1 } from "@jutro/components";
import { InfoLabel as InfoLabel_1 } from "@jutro/components";
import { InlineNotification as InlineNotification_1 } from "@jutro/components";
import { InputMaskField } from "@jutro/components";
import { Link as Link_1 } from "@jutro/router";
import { Loader as Loader_1 } from "@jutro/components";
import { LookupField } from "@jutro/components";
import { GlobalizationChooser as GlobalizationChooser_1 } from "@jutro/components";
import { NotificationAction as NotificationAction_1 } from "@jutro/components";
import { NumberValue as NumberValue_1 } from "@jutro/components";
import { StepperField } from "@jutro/components";
import { SwitchField } from "@jutro/components";
import { Slider as Slider_1 } from "@jutro/components";
import { TabSet as TabSet_1 } from "@jutro/components";
import { Tab as Tab_1 } from "@jutro/components";
import { ThemeChooser as ThemeChooser_1 } from "@jutro/components";
import { TreeNode as TreeNode_1 } from "@jutro/components";
import { TreeView as TreeView_1 } from "@jutro/components";
import { DateTimeField } from "@jutro/components";
import { DateTimeZoneField } from "@jutro/components";
import { TopNavigation as TopNavigation_1 } from "@jutro/router";
import { SideNavigation as SideNavigation_1 } from "@jutro/router";
import { InlineLoader as InlineLoader_1 } from "@jutro/components";
import { IFrame as IFrame_1 } from "@jutro/components";
import { IntlElement as IntlElement_1 } from "@jutro/components";
import { Tag as Tag_1 } from "@jutro/components";
import { TagCollection as TagCollection_1 } from "@jutro/components";
import { SimpleProgressBar as SimpleProgressBar_1 } from "@jutro/components";
import { PhaseProgressBar as PhaseProgressBar_1 } from "@jutro/components";
import { StepProgressBar as StepProgressBar_1 } from "@jutro/components";
import { DateRangeField } from "@jutro/components";
import { ErrorBoundary as ErrorBoundary_1 } from "@jutro/components";
import { FormattedPhoneNumber as FormattedPhoneNumber_1 } from "@jutro/components";
import { PhoneNumberValue as PhoneNumberValue_1 } from "@jutro/components";
import { LanguageSelector as LanguageSelector_1 } from "@jutro/components";
import { SimpleDateField } from "@jutro/components";
import { SimpleMonthYearField } from "@jutro/components";
import { MonthYearField } from "@jutro/components";
