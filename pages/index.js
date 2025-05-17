import { useEffect, useRef, useState } from 'react';
import * as Ably from 'ably';

const ablyClient = new Ably.Realtime({
  authUrl: '/api/createTokenRequest',
});

export default function Home() {
  const inputRef = useRef();
  const [messages, setMessages] = useState([]);
  const channelRef = useRef(null);

  useEffect(() => {
    const setup = async () => {
      const channel = await ablyClient.channels.get('chat-demo');
      channelRef.current = channel;

      channel.subscribe('chat-message', (msg) => {
        setMessages((prev) => [...prev, msg.data]);
      });
    };

    setup();

    return () => {
      channelRef.current?.unsubscribe();
    };
  }, []);

  const sendMessage = async () => {
    const text = inputRef.current.value.trim();
    if (!text) return;

    await channelRef.current.publish('chat-message', {
      text,
      time: new Date().toLocaleTimeString(),
    });

    inputRef.current.value = '';
  };

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial' }}>
      <h1>💬 Live Chat</h1>

      <div style={{
        maxHeight: '300px',
        overflowY: 'auto',
        border: '1px solid #ccc',
        padding: '1rem',
        marginBottom: '1rem',
        background: '#f9f9f9'
      }}>
        {messages.map((msg, i) => (
          <div key={i}><strong>{msg.time}:</strong> {msg.text}</div>
        ))}
      </div>

      <input ref={inputRef} placeholder="Type a message..." />
      <button onClick={sendMessage} style={{ marginLeft: '10px' }}>Send</button>
    </div>
  );
}
