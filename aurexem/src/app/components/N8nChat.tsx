'use client';

import { useEffect } from 'react';

export default function N8nChat() {
  useEffect(() => {
    // CDN CSS insert
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://cdn.jsdelivr.net/npm/@n8n/chat/dist/style.css';
    document.head.appendChild(link);

    // CDN JS Module insert
    const script = document.createElement('script');
    script.type = 'module';
    script.src = 'https://cdn.jsdelivr.net/npm/@n8n/chat/dist/chat.bundle.es.js';
    script.onload = () => {
      const win = window as any;
      if (win.createChat) {
        win.createChat({
          webhookUrl: 'https://aurexem.app.n8n.cloud/webhook/df634c95-b0cb-4b38-aea9-feb3c397fce3/chat'
        });
      }
    };
    document.body.appendChild(script);
  }, []);

  return null;
}