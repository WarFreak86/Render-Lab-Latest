'use client';

import { cn } from '@/lib/utils';

interface FilterChipProps {
    label: string;
    active: boolean;
    onClick: () => void;
    className?: string;
}

export function FilterChip({ label, active, onClick, className }: FilterChipProps): React.JSX.Element {
    return (
        <button
            onClick={onClick}
            className={cn(
                'px-4 py-2 text-sm font-medium transition-all duration-200 ease-out border',
                active
                    ? 'bg-neutral-900 text-white border-neutral-900'
                    : 'bg-white text-neutral-600 border-neutral-200 hover:border-neutral-400 hover:text-neutral-900',
                className
            )}
        >
            {label}
        </button>
    );
}
