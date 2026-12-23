import { useEffect } from 'react';

export default function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} · BOOKNEX` : 'BOOKNEX — Stories worth keeping';
  }, [title]);
}
