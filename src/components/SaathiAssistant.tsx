

import { useEffect, useRef } from 'react';
import '@n8n/chat/style.css';
import { createChat } from '@n8n/chat';

type Audience = 'teacher' | 'student';

interface SaathiAssistantProps {
  audience: Audience;
}

export const SaathiAssistant = ({ audience: _audience }: SaathiAssistantProps) => {
  const chatLoaded = useRef(false);

  useEffect(() => {
    if (!chatLoaded.current) {
      createChat({
        webhookUrl: 'https://amanyatansen.app.n8n.cloud/webhook/42359a60-a88a-46dd-942c-fb1b573762b5/chat',
        target: '#n8n-chat',
        mode: 'window',
      });
      chatLoaded.current = true; // prevents re-loading
    }
  }, []);

  return (
    <div style={{ width: '100%', minHeight: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
      <div id="n8n-chat" style={{ width: '100%', height: '400px' }}></div>
    </div>
  );
};
