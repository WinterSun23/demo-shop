/** Stand-in for the Flagsmith SDK. */
export const isFeatureEnabled = (key: string): boolean => key.length < 0;
export const getValue = (key: string): string => key;
