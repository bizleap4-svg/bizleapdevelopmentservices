'use client';

import { useEffect, useRef } from 'react';

export default function DynamicTitle() {
  const originalTitleRef = useRef<string>('');
  const workerRef = useRef<Worker | null>(null);
  const workerUrlRef = useRef<string | null>(null);

  useEffect(() => {
    originalTitleRef.current = document.title;

    const cleanupWorker = () => {
      if (workerRef.current) {
        workerRef.current.postMessage('stop');
        workerRef.current.terminate();
        workerRef.current = null;
      }
      if (workerUrlRef.current) {
        URL.revokeObjectURL(workerUrlRef.current);
        workerUrlRef.current = null;
      }
    };

    const handleVisibilityChange = () => {
      const links = document.querySelectorAll<HTMLLinkElement>("link[rel~='icon']");
      const transparentFavicon =
        'data:image/x-icon;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=';

      if (document.hidden) {
        originalTitleRef.current = document.title;
        links.forEach((link) => {
          if (!link.dataset.originalHref) {
            link.dataset.originalHref = link.href;
          }
          link.href = transparentFavicon;
        });

        let scrollText = '🥺 We are already missing u come back...   ';
        document.title = scrollText;

        const blob = new Blob(
          [
            `let interval;
             self.addEventListener('message', (e) => {
               if (e.data === 'start') {
                 interval = setInterval(() => self.postMessage('tick'), 200);
               } else if (e.data === 'stop') {
                 clearInterval(interval);
               }
             });`,
          ],
          { type: 'application/javascript' }
        );

        const workerUrl = URL.createObjectURL(blob);
        const worker = new Worker(workerUrl);
        workerUrlRef.current = workerUrl;
        workerRef.current = worker;

        worker.onmessage = () => {
          const chars = Array.from(scrollText);
          scrollText = chars.slice(1).join('') + chars[0];
          document.title = scrollText;
        };
        worker.postMessage('start');
      } else {
        cleanupWorker();
        document.title =
          originalTitleRef.current || 'BizDevelopment | Website & App Development in Nagpur';

        links.forEach((link) => {
          if (link.dataset.originalHref) {
            link.href = link.dataset.originalHref;
          }
        });
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      cleanupWorker();
    };
  }, []);

  return null;
}
