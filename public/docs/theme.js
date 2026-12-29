try {
  const theme = localStorage.getItem('opendeaf-theme');
  if (theme === 'dark' || (theme !== 'light' && matchMedia('(prefers-color-scheme:dark)').matches)) {
    document.documentElement.dataset.theme = 'dark';
  }
} catch { /* Use the default theme if storage access is denied. */ }
