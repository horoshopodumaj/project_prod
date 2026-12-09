import { StringMatcher } from 'cypress/types/net-stubbing';

export function selectByTestId(testId: StringMatcher): string {
    return `[data-testid="${testId}"]`;
}
