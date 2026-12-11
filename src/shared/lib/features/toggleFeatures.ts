import { FeatureFlags } from '@/shared/types/featureFlags';
import { getFeatureFlags } from './setGetFeatures';

export interface ToggleFeatures<T> {
    name: keyof FeatureFlags;
    on: () => T;
    off: () => T;
}

export function toggleFeatures<T>({ on, off, name }: ToggleFeatures<T>): T {
    if (getFeatureFlags(name)) {
        return on();
    }

    return off();
}
