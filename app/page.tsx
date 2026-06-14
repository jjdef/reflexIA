'use client';

import { useState } from 'react';
import ChatInterface from '@/components/ChatInterface';
import DisclaimerScreen from '@/components/DisclaimerScreen';

export default function Home() {
  const [accepted, setAccepted] = useState(false);

  return (
    <main className="bg-gray-100">
      {accepted ? (
        <ChatInterface />
      ) : (
        <DisclaimerScreen onAccept={() => setAccepted(true)} />
      )}
    </main>
  );
}
