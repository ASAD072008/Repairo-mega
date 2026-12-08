import React, { useState } from 'react';

interface AvatarProps {
  name: string;
  src?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export const Avatar: React.FC<AvatarProps> = ({ name, src, size = 'md', className = '' }) => {
  const [imageFailed, setImageFailed] = useState(!src);

  const getInitials = (fullName: string) => {
    const parts = fullName.trim().split(' ');
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return fullName.slice(0, 2).toUpperCase();
  };

  const sizeClasses = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-10 h-10 text-xs',
    lg: 'w-12 h-12 text-sm',
    xl: 'w-14 h-14 text-base'
  };

  const getBackgroundColor = (str: string) => {
    const colors = [
      'bg-emerald-100 text-emerald-800 border-emerald-200',
      'bg-sky-100 text-sky-800 border-sky-200',
      'bg-amber-100 text-amber-800 border-amber-200',
      'bg-slate-200 text-slate-800 border-slate-300',
      'bg-teal-100 text-teal-800 border-teal-200'
    ];
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      hash = str.charCodeAt(i) + ((hash << 5) - hash);
    }
    return colors[Math.abs(hash) % colors.length];
  };

  if (!imageFailed && src) {
    return (
      <div className={`${sizeClasses[size]} rounded-xl overflow-hidden shrink-0 border border-slate-200 bg-slate-100 ${className}`}>
        <img
          src={src}
          alt={name}
          referrerPolicy="no-referrer"
          onError={() => setImageFailed(true)}
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className={`${sizeClasses[size]} ${getBackgroundColor(name)} rounded-xl font-bold flex items-center justify-center shrink-0 border tracking-wide select-none ${className}`}
      title={name}
    >
      {getInitials(name)}
    </div>
  );
};
