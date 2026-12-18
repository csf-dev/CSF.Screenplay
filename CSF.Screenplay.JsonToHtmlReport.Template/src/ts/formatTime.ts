
export const formatTime = (ticks: number) => {
    if (ticks > 10000000) return `${(ticks / 10000000).toFixed(2)} s`;
    if (ticks >= 10000) return `${(ticks / 10000).toFixed(2)} ms`;
    return `${(ticks / 10000).toFixed(4)} ms`;
};
