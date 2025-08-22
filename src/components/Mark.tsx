import React from 'react';

export function Mark({ size = 40, src = '/logo.png', alt = 'Cryptalist logo' }: { 
  size?: number; 
  src?: string; 
  alt?: string; 
}) {
  return (
    <img 
      width={size} 
      height={size} 
      src={src} 
      alt={alt}
      className="object-contain"
    />
  );
}
