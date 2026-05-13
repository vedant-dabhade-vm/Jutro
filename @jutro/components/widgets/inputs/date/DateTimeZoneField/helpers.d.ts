import { DataTypeShapeWithDateTime, DateObjectValueShape, DateTimeZoneValueShape } from '@jutro/prop-types';
export type DateTimeZoneInternal = {
    datetime?: DateObjectValueShape;
    timezone: string;
};
export declare const parseDateTimeZoneFromDataType: (value: DateTimeZoneValueShape, defaultTimeZone: string, showTime?: boolean) => DateTimeZoneInternal;
export declare const formatDateTimeZoneToDataType: (value: DateTimeZoneInternal, dataType: DataTypeShapeWithDateTime, showTime?: boolean) => DateTimeZoneValueShape;
