import sizes from './sizes.json';
export const dim = (src: string) => (sizes as Record<string, { width: number; height: number }>)[src];
