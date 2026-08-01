import React from 'react';
import { cn } from '../../utils/cn';

interface AvatarProps {
  src?: string;
  name?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  showBorder?: boolean;
}

const sizeMap = {
  xs: 'w-6 h-6 text-xs',
  sm: 'w-8 h-8 text-sm',
  md: 'w-10 h-10 text-base',
  lg: 'w-12 h-12 text-lg',
  xl: 'w-16 h-16 text-xl',
};

export function Avatar({ src, name, size = 'md', className, showBorder = false }: AvatarProps) {
  const initials = name
    ? name.split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase()
    : '?';

  if (src) {
    return (
      <img
        src={src}
        alt={name ?? 'User avatar'}
        className={cn(
          'rounded-full object-cover',
          sizeMap[size],
          showBorder && 'ring-2 ring-white',
          className
        )}
      />
    );
  }

  return (
    <div
      className={cn(
        'rounded-full bg-primary text-white flex items-center justify-center font-semibold',
        sizeMap[size],
        showBorder && 'ring-2 ring-white',
        className
      )}
      aria-label={name}
    >
      {initials}
    </div>
  );
}
