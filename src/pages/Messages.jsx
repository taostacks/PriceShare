import React, { useEffect, useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import Sidebar from '../components/Sidebar';
import {
  getConversations,
  getMessages,
  sendMessage,
} from '../services/api';

export default function Messages() {
  const theme = useTheme();
  const [conversations, setConversations] = useState([]);
  const [selected, setSelected] = useState(null);
  const [messages, setMessages] = useState([]);
  const [body, setBody] = useState('');

  useEffect(() => {
    getConversations()
      .then((res) => setConversations(res.data.data ?? res.data))
      .catch(() => setConversations([]));
  }, []);

  const openConversation = async (conversation) => {
    setSelected(conversation);
    const res = await getMessages(conversation.id);
    setMessages((res.data.data ?? res.data).slice().reverse());
  };

  const submit = async (event) => {
    event.preventDefault();
    if (!selected || !body.trim()) return;
    const res = await sendMessage(selected.id, body.trim());
    setMessages((current) => [...current, res.data.message]);
    setBody('');
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: theme.bg, color: theme.text }}>
      <Sidebar />
      <aside style={{ width: '260px', borderRight: `1px solid ${theme.cardBorder}`, padding: '24px' }}>
        <h2>Messages</h2>
        {conversations.map((conversation) => (
          <button
            key={conversation.id}
            onClick={() => openConversation(conversation)}
            style={{
              width: '100%', textAlign: 'left', padding: '12px', marginBottom: '8px',
              border: `1px solid ${theme.cardBorder}`, borderRadius: '10px',
              background: theme.card, color: theme.text, cursor: 'pointer',
            }}
          >
            Conversation #{conversation.id}
          </button>
        ))}
      </aside>
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '24px' }}>
        <div style={{ flex: 1, overflowY: 'auto' }}>
          {messages.map((message) => (
            <div key={message.id} style={{ marginBottom: '10px', padding: '10px 12px', background: theme.card, borderRadius: '10px' }}>
              <strong>{message.sender?.name}: </strong>{message.body}
            </div>
          ))}
        </div>
        {selected && (
          <form onSubmit={submit} style={{ display: 'flex', gap: '8px' }}>
            <input
              value={body}
              onChange={(e) => setBody(e.target.value)}
              style={{ flex: 1, padding: '12px', borderRadius: '10px', border: `1px solid ${theme.cardBorder}`, background: theme.card, color: theme.text }}
              placeholder="Write a message..."
            />
            <button type="submit" style={{ padding: '12px 18px', borderRadius: '10px', border: 0, background: theme.accent, fontWeight: 800 }}>
              Send
            </button>
          </form>
        )}
      </main>
    </div>
  );
}
