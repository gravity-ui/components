import * as React from 'react';

import {b} from '../../../constants';
import {useFocusContext, useInputContext} from '../../../context';
import {useApplyCallbackOnBlur} from '../../../hooks';

import {useKeyDownHandler} from './useKeyDownHandler';

export const useWrapper = () => {
    const focusInfo = useFocusContext();
    const inputInfo = useInputContext();

    const {tokens, fields, isEditable, isClearable, className, size, wrapperRef} = inputInfo.state;
    const {onApplyChanges, onClearInput} = inputInfo.callbacks;

    const {focus} = focusInfo.state;
    const {onBlur, onFocus} = focusInfo.callbacks;

    const blurCallback = React.useCallback(() => {
        onBlur();
        onApplyChanges();
    }, [onApplyChanges, onBlur]);

    const handleBlur = useApplyCallbackOnBlur(blurCallback);
    const handleKeyDown = useKeyDownHandler();
    const handleClear = React.useCallback(() => {
        onClearInput();
        onFocus({
            idx: tokens.length,
            key: fields[0].key,
        });
    }, [fields, onClearInput, onFocus, tokens.length]);

    const isEmptyAreaPress = React.useCallback(
        (event: React.MouseEvent<HTMLDivElement>) =>
            isEditable &&
            event.button === 0 &&
            (event.target === event.currentTarget ||
                (event.target instanceof Element &&
                    event.target.classList.contains(b('token-list')))),
        [isEditable],
    );

    const handleMouseDown = React.useCallback(
        (event: React.MouseEvent<HTMLDivElement>) => {
            if (isEmptyAreaPress(event)) {
                // Keep the focus inside TokenizedInput until the click moves it.
                event.preventDefault();
            }
        },
        [isEmptyAreaPress],
    );

    const handleClick = React.useCallback(
        (event: React.MouseEvent<HTMLDivElement>) => {
            if (isEmptyAreaPress(event) && fields[0]) {
                const newTokenIdx = tokens.filter((t) => t.kind !== 'new').length;
                onFocus({
                    idx: newTokenIdx,
                    key: fields[0].key,
                    offset: -1,
                    openSuggestions: true,
                });
            }
        },
        [fields, isEmptyAreaPress, onFocus, tokens],
    );

    const classNames = React.useMemo(
        () => ({
            wrapper: b(
                'wrapper',
                {
                    disabled: !isEditable,
                    focused: Boolean(focus),
                    size,
                },
                className,
            ),
            clearButton: b('clear-button'),
        }),
        [className, focus, isEditable, size],
    );

    return React.useMemo(
        () => ({
            state: {isEditable, isClearable, classNames, wrapperRef},
            callbacks: {
                onBlur: handleBlur,
                onKeyDown: handleKeyDown,
                onMouseDown: handleMouseDown,
                onClick: handleClick,
                onClear: handleClear,
            },
        }),
        [
            classNames,
            handleBlur,
            handleClear,
            handleClick,
            handleKeyDown,
            handleMouseDown,
            isClearable,
            isEditable,
            wrapperRef,
        ],
    );
};
