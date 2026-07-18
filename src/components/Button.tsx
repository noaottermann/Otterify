import React from 'react';

type ButtonProps = {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary';
};

export const Button: React.FC<ButtonProps> = ({ title, onPress, variant = 'primary' }) => {
  return (
    <button
      onClick={onPress}
      style={{
        padding: '12px 24px',
        borderRadius: '8px',
        border: 'none',
        backgroundColor: variant === 'primary' ? '#007AFF' : '#F0F0F0',
        color: variant === 'primary' ? '#FFFFFF' : '#333333',
        cursor: 'pointer',
        fontSize: '16px',
        fontWeight: '600',
      }}
    >
      {title}
    </button>
  );
};