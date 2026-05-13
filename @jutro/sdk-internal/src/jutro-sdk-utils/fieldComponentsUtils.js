"use strict";

var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.useDateTimeState = exports.useDateState = exports.getChoices = void 0;
var _slicedToArray2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/slicedToArray"));
var _react = require("react");
var _isEqual = _interopRequireDefault(require("lodash/isEqual"));
const getChoices = fieldSchema => {
  var _fieldSchema$xGwFor;
  const schemaChoices = fieldSchema['x-gw-choices'];
  const forbiddenChoicesCodes = ((_fieldSchema$xGwFor = fieldSchema['x-gw-forbidden']) !== null && _fieldSchema$xGwFor !== void 0 ? _fieldSchema$xGwFor : []).map(_ref => {
    let code = _ref.code;
    return code;
  });
  return (schemaChoices || []).filter(_ref2 => {
    let code = _ref2.code;
    return !forbiddenChoicesCodes.includes(code);
  });
};
exports.getChoices = getChoices;
const useDateState = (sdkFieldState, setSdkFieldState) => {
  const _useState = (0, _react.useState)(null),
    _useState2 = (0, _slicedToArray2.default)(_useState, 2),
    datePickerState = _useState2[0],
    setDatePickerState = _useState2[1];
  (0, _react.useEffect)(() => {
    const jutroDate = transformDateStringIntoJutro(sdkFieldState);
    setDatePickerState(prevState => (0, _isEqual.default)(jutroDate, prevState) ? prevState : jutroDate);
  }, [sdkFieldState]);
  const onChange = (0, _react.useCallback)(newDate => {
    const dateString = transformJutroIntoDateString(newDate);
    if (dateString !== sdkFieldState && (dateString !== undefined || sdkFieldState !== undefined)) {
      setSdkFieldState(dateString);
    }
  }, [sdkFieldState, setSdkFieldState]);
  return {
    datePickerState,
    onChange
  };
};
exports.useDateState = useDateState;
const useDateTimeState = (sdkFieldState, setSdkFieldState) => {
  const _useState3 = (0, _react.useState)(null),
    _useState4 = (0, _slicedToArray2.default)(_useState3, 2),
    datePickerState = _useState4[0],
    setDatePickerState = _useState4[1];
  const _useState5 = (0, _react.useState)(null),
    _useState6 = (0, _slicedToArray2.default)(_useState5, 2),
    timePickerState = _useState6[0],
    setTimePickerState = _useState6[1];
  (0, _react.useEffect)(() => {
    const _transformDateTimeStr = transformDateTimeStringIntoJutro(sdkFieldState),
      _transformDateTimeStr2 = (0, _slicedToArray2.default)(_transformDateTimeStr, 2),
      jutroDate = _transformDateTimeStr2[0],
      jutroTime = _transformDateTimeStr2[1];
    setDatePickerState(prevDatePickerState => (0, _isEqual.default)(jutroDate, prevDatePickerState) ? prevDatePickerState : jutroDate);
    setTimePickerState(prevTimePickerState => (0, _isEqual.default)(jutroTime, prevTimePickerState) ? prevTimePickerState : jutroTime);
  }, [sdkFieldState]);
  const onChange = (0, _react.useCallback)((newDate, newTime) => {
    const dateTimeString = transformJutroIntoDateTimeString(newDate, newTime);
    if (dateTimeString !== sdkFieldState && (dateTimeString !== undefined || sdkFieldState !== undefined)) {
      setSdkFieldState(dateTimeString);
    }
  }, [sdkFieldState, setSdkFieldState]);
  return {
    datePickerState,
    timePickerState,
    onChange
  };
};
exports.useDateTimeState = useDateTimeState;
const transformDateStringIntoJutro = dateString => {
  if (!dateString) {
    return null;
  }
  const _dateString$split = dateString.split('-'),
    _dateString$split2 = (0, _slicedToArray2.default)(_dateString$split, 3),
    year = _dateString$split2[0],
    month = _dateString$split2[1],
    day = _dateString$split2[2];
  const yearValue = year !== 'undefined' ? Number(year) : undefined;
  const monthValue = month !== 'undefined' ? Number(month) : undefined;
  const dayValue = day !== 'undefined' ? Number(day) : undefined;
  const dateObj = {
    ...(yearValue !== undefined && {
      year: yearValue
    }),
    ...(monthValue !== undefined && {
      month: monthValue
    }),
    ...(dayValue !== undefined && {
      day: dayValue
    })
  };
  return Object.keys(dateObj).length > 0 ? dateObj : null;
};
const transformTimeStringIntoJutro = timeString => {
  const _timeString$split = timeString.split(':'),
    _timeString$split2 = (0, _slicedToArray2.default)(_timeString$split, 2),
    hour = _timeString$split2[0],
    minute = _timeString$split2[1];
  const hourValue = hour !== 'undefined' ? Number(hour) : undefined;
  const minuteValue = minute !== 'undefined' ? Number(minute) : undefined;
  const timeObj = {
    ...(hourValue !== undefined && {
      hour: hourValue
    }),
    ...(minuteValue !== undefined && {
      minute: minuteValue
    })
  };
  return Object.keys(timeObj).length > 0 ? timeObj : null;
};
const transformDateTimeStringIntoJutro = dateTimeString => {
  if (!dateTimeString) {
    return [null, null];
  }
  const _dateTimeString$split = dateTimeString.split('T'),
    _dateTimeString$split2 = (0, _slicedToArray2.default)(_dateTimeString$split, 2),
    datePart = _dateTimeString$split2[0],
    timePart = _dateTimeString$split2[1];
  return [transformDateStringIntoJutro(datePart), transformTimeStringIntoJutro(timePart)];
};
const transformJutroIntoDateString = date => {
  if (!date || date.year == null && date.month == null && date.day == null) {
    return undefined;
  }
  const year = date.year != null ? date.year.toString().padStart(4, '0') : 'undefined';
  const month = date.month != null ? date.month.toString().padStart(2, '0') : 'undefined';
  const day = date.day != null ? date.day.toString().padStart(2, '0') : 'undefined';
  return "".concat(year, "-").concat(month, "-").concat(day);
};
const transformJutroIntoTimeString = time => {
  if (!time) {
    return undefined;
  }
  const hour = time.hour != null ? time.hour.toString().padStart(2, '0') : 'undefined';
  const minute = time.minute != null ? time.minute.toString().padStart(2, '0') : 'undefined';
  return "".concat(hour, ":").concat(minute, ":00+00:00");
};
const transformJutroIntoDateTimeString = (date, time) => {
  const dateString = transformJutroIntoDateString(date);
  const timeString = transformJutroIntoTimeString(time);
  if (!dateString && !timeString) {
    return undefined;
  }
  return "".concat(dateString || 'undefined-undefined-undefined', "T").concat(timeString || 'undefined:undefined:00+00:00');
};