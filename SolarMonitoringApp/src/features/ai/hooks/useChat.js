/**
 * useChat - Logic for SolarGPT Chat Interaction
 */

import { useState, useCallback } from 'react';
import { chatWithSolarGPT } from '../../../services/aiService';
import { DEVICE_CONFIG } from '../../../core/config';

export const useChat = (deviceId = DEVICE_CONFIG.DEFAULT_DEVICE_ID) => {
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      text: 'Merhaba! Ben SolarGPT. Güneş enerjisi sisteminiz hakkında bana her şeyi sorabilirsiniz. Size nasıl yardımcı olabilirim? ☀️',
      sender: 'ai',
      timestamp: new Date().toISOString()
    }
  ]);
  const [loading, setLoading] = useState(false);

  const sendMessage = useCallback(async (text) => {
    if (!text.trim()) return;

    // Add user message immediately
    const userMsg = {
      id: `user-${Date.now()}`,
      text: text,
      sender: 'user',
      timestamp: new Date().toISOString()
    };
    
    setMessages(prev => [...prev, userMsg]);
    setLoading(true);

    try {
      const { data, error } = await chatWithSolarGPT(deviceId, text);
      
      if (error) {
        // Handle error
        setMessages(prev => [...prev, {
          id: `ai-error-${Date.now()}`,
          text: 'Üzgünüm, şu an bağlantı kuramıyorum. Lütfen hatanızı kontrol edin veya daha sonra tekrar deneyin.',
          sender: 'ai',
          isError: true,
          timestamp: new Date().toISOString()
        }]);
      } else {
        // Add AI response
        setMessages(prev => [...prev, {
          id: `ai-${Date.now()}`,
          text: data.response,
          sender: 'ai',
          timestamp: data.timestamp
        }]);
      }
    } catch (err) {
      console.log('Chat Error:', err);
    } finally {
      setLoading(false);
    }
  }, [deviceId]);

  return {
    messages,
    loading,
    sendMessage
  };
};
