'use client';

import { useEffect } from 'react';
import '@n8n/chat/style.css';
import { createChat } from '@n8n/chat';

export default function N8nChat() {
  useEffect(() => {
    createChat({
      webhookUrl: 'https://aurexem.app.n8n.cloud/webhook/df634c95-b0cb-4b38-aea9-feb3c397fce3/chat',
    });
  }, []);

  return null;
}