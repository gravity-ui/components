import * as React from 'react';

import {useFocusContext, useInputContext} from '../../../context';

import {useTokenList} from './useTokenList';

export function TokenList() {
    const {Token, tokens, newTokenIdx, classNames} = useTokenList();
    const {fields, isEditable} = useInputContext().state;
    const {onFocus} = useFocusContext().callbacks;

    const isBackgroundPress = (event: React.MouseEvent<HTMLDivElement>) =>
        isEditable && event.button === 0 && event.target === event.currentTarget;

    return (
        <div
            className={classNames.wrapper}
            role="presentation"
            onMouseDown={(event) => {
                if (isBackgroundPress(event)) {
                    // Keep the focus inside TokenizedInput until the click moves it.
                    event.preventDefault();
                }
            }}
            onClick={(event) => {
                if (isBackgroundPress(event) && fields[0]) {
                    onFocus({
                        idx: newTokenIdx,
                        key: fields[0].key,
                        offset: -1,
                        openSuggestions: true,
                    });
                }
            }}
        >
            {tokens.map((token, idx) => {
                if (token.kind === 'new') {
                    return null;
                }

                return <Token key={token.id} idx={idx} />;
            })}
            <Token key={`newToken-${newTokenIdx}`} idx={newTokenIdx} kind="new" />
        </div>
    );
}
