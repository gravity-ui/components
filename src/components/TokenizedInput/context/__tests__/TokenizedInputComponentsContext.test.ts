import {renderHook} from '@testing-library/react';

// Load Field first to exercise the circular import through useField.
import {Field} from '../../components/Field/Field';
import {useTokenizedInputComponents} from '../TokenizedInputComponentsContext';

it('provides the default Field when Field loads before the context', () => {
    const {result} = renderHook(() => useTokenizedInputComponents());

    expect(result.current.Field).toBe(Field);
});
