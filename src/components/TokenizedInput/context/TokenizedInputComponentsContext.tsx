import * as React from 'react';

import {
    FieldComponent,
    SuggestionsComponent,
    TokenComponent,
    TokenListComponent,
    WrapperComponent,
} from '../components';
import type {TokenizedInputComposition} from '../types';

// Components import this context, so read their exports only after module initialization.
const TokenizedInputComponentsContext = React.createContext<TokenizedInputComposition>({
    get Wrapper() {
        return WrapperComponent;
    },
    get TokenList() {
        return TokenListComponent;
    },
    get Token() {
        return TokenComponent;
    },
    get Field() {
        return FieldComponent;
    },
    get Suggestions() {
        return SuggestionsComponent;
    },
});

export function TokenizedInputComponentContextProvider({
    Wrapper,
    TokenList,
    Token,
    Field,
    Suggestions,
    children,
}: React.PropsWithChildren<TokenizedInputComposition>) {
    const ctxValue = React.useMemo(
        () => ({
            Wrapper,
            TokenList,
            Token,
            Field,
            Suggestions,
        }),
        [Field, Suggestions, Token, TokenList, Wrapper],
    );

    return (
        <TokenizedInputComponentsContext.Provider value={ctxValue}>
            {children}
        </TokenizedInputComponentsContext.Provider>
    );
}

export const useTokenizedInputComponents = () => {
    const ctx = React.useContext(TokenizedInputComponentsContext);

    if (!ctx) {
        throw new Error('TokenizedInput context is not defined');
    }

    return ctx;
};
