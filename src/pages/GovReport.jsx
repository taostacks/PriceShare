import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { useToast } from '../context/ToastContext';
import Sidebar from '../components/Sidebar';
import { createEscalation } from '../services/api';

export default function GovReport() {
  const theme = useTheme();
  const { showToast } = useToast();
  const [form, setForm] = useState({
    post_id: '',
    agency: 'Consumer Protection',
    reason: '',
    details: '',
  });
  const [submitting, setSubmitting] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    try {
      await createEscalation({
        ...form,
        post_id: form.post_id ? Number(form.post_id) : null,
      });
      showToast('Report escalated successfully', 'success');
      setForm({ post_id: '', agency: 'Consumer Protection', reason: '', details: '' });
    } catch (error) {
      showToast(error.response?.data?.message || 'Could not submit escalation', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const fieldStyle = {
    width: '100%',
    padding: '12px',
    borderRadius: '10px',
    border: `1px solid ${theme.cardBorder}`,
    background: theme.card,
    color: theme.text,
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: theme.bg, color: theme.text }}>
      <Sidebar />
      <main style={{ flex: 1, padding: '40px', maxWidth: '720px' }}>
        <h1 style={{ marginBottom: '8px' }}>Government / Consumer Report</h1>
        <p style={{ color: theme.textMuted, marginBottom: '24px' }}>
          Escalate suspected price gouging or harmful market activity for review.
        </p>
        <form onSubmit={submit} style={{ display: 'grid', gap: '14px' }}>
          <input
            style={fieldStyle}
            type="number"
            placeholder="Report/Post ID (optional)"
            value={form.post_id}
            onChange={(e) => setForm({ ...form, post_id: e.target.value })}
          />
          <input
            style={fieldStyle}
            placeholder="Agency"
            value={form.agency}
            onChange={(e) => setForm({ ...form, agency: e.target.value })}
          />
          <input
            style={fieldStyle}
            required
            maxLength={150}
            placeholder="Reason"
            value={form.reason}
            onChange={(e) => setForm({ ...form, reason: e.target.value })}
          />
          <textarea
            style={{ ...fieldStyle, minHeight: '180px', resize: 'vertical' }}
            maxLength={3000}
            placeholder="Details"
            value={form.details}
            onChange={(e) => setForm({ ...form, details: e.target.value })}
          />
          <button
            type="submit"
            disabled={submitting}
            style={{
              padding: '14px',
              border: 0,
              borderRadius: '10px',
              background: theme.accent,
              color: '#07110b',
              fontWeight: 800,
              cursor: 'pointer',
            }}
          >
            {submitting ? 'Submitting...' : 'Submit Escalation'}
          </button>
        </form>
      </main>
    </div>
  );
}
