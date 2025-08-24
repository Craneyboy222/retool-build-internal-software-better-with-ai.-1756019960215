import React from 'react';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <html lang="en">
      <head>
        <title>Enterprise App</title>
      </head>
      <body>
        <header>
          <h1>Enterprise App Header</h1>
        </header>
        <main>{children}</main>
        <footer>
          <p>© 2025 Enterprise Inc.</p>
        </footer>
      </body>
    </html>
  );
};

export default Layout;