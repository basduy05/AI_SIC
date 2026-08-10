import React from 'react';
import './globals.css';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <html lang="vi" className="dark">
      <head>
        <title>Healthcare Multimodal Chatbot - Medical AI Agent</title>
        <meta name="description" content="Hệ thống Chatbot Y Tế Đa Phương Thức chuẩn đoán sơ bộ triệu chứng bằng AI" />
      </head>
      <body className="bg-slate-950 text-slate-100 antialiased selection:bg-sky-500 selection:text-white">
        {children}
      </body>
    </html>
  );
};

export default Layout;
