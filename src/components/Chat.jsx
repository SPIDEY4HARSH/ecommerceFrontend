import React, { useState, useRef, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  TextField, Button, Box, CircularProgress, Paper, Typography, Grow, Fade
} from '@mui/material';
import { addMessage, reset } from '../redux/chatSlice';
import API from '../api';
import ProductCard from './ProductCard';

export default function Chat() {
  const { messages, sessionId } = useSelector(state => state.chat);
  const token = useSelector(state => state.auth.access);
  const dispatch = useDispatch();
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const chatEndRef = useRef(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const send = async () => {
    if (!input) return;
    dispatch(addMessage({ sender: 'user', text: input }));
    setLoading(true);
    setError(null);
    try {
      const res = await API.post('/chat/', { session_id: sessionId, message: input },
        { headers: { Authorization: `Bearer ${token}` } });
      if (res.data && typeof res.data.bot_message === 'string') {
        dispatch(addMessage({
          sender: 'bot',
          text: res.data.bot_message,
          products: Array.isArray(res.data.products) ? res.data.products : []
        }));
      } else {
        setError('Invalid response from server.');
      }
      setInput('');
    } catch (err) {
      console.error('API call error:', err);
      setError('Failed to send message. Please try again.');
    }
    setLoading(false);
  };

  return (
    <Box sx={{ p: 2, maxWidth: 700, mx: 'auto' }}>
      <Box
        sx={{
          maxHeight: 450,
          overflowY: 'auto',
          mb: 2,
          px: 1,
          border: '1px solid #e0e0e0',
          borderRadius: 2,
          backgroundColor: '#f9f9f9',
        }}
      >
        {messages.map((msg, i) => (
          <Grow in key={i} timeout={400}>
            <Box sx={{ mb: 2, textAlign: msg.sender === 'user' ? 'right' : 'left' }}>
              <Paper
                elevation={1}
                sx={{
                  display: 'inline-block',
                  px: 2,
                  py: 1,
                  borderRadius: 3,
                  backgroundColor: msg.sender === 'user' ? '#e1f5fe' : '#ffffff',
                  maxWidth: '80%',
                  wordBreak: 'break-word',
                }}
              >
                <Typography variant="body1" sx={{ fontSize: 15 }}>
                  {msg.text}
                </Typography>
                <Fade in={!!msg.products?.length}>
                  <Box sx={{ mt: 1, display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                    {msg.products?.map((p, j) => (
                      <ProductCard key={j} product={p} />
                    ))}
                  </Box>
                </Fade>
              </Paper>
            </Box>
          </Grow>
        ))}
        {loading && (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 2 }}>
            <CircularProgress size={24} />
          </Box>
        )}
        {error && (
          <Typography color="error" variant="body2" sx={{ textAlign: 'center', mb: 1 }}>
            {error}
          </Typography>
        )}
        <div ref={chatEndRef} />
      </Box>

      <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
        <TextField
          fullWidth
          variant="outlined"
          placeholder="Type your message..."
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && send()}
        />
        <Button variant="contained" onClick={send} disabled={loading}>Send</Button>
        <Button variant="outlined" onClick={() => dispatch(reset())} disabled={loading}>Reset</Button>
      </Box>
    </Box>
  );
}
