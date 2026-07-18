import React from 'react';

type HeaderProps = {
  title: string;
  subtitle?: string;
};

export const Header: React.FC<HeaderProps> = ({ title, subtitle }) => {
  return (
    <header style={{ padding: '16px', backgroundColor: '#FFFFFF' }}>
      <h1 style={{ margin: 0, fontSize: '24px', fontWeight: '700' }}>{title}</h1>
      {subtitle && <p style={{ margin: '8px 0 0 0', color: '#666666', fontSize: '16px' }}>{subtitle}</p>}
    </header>
  );
};