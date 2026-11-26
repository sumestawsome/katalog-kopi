import React, { createContext, useContext, useState, useCallback } from 'react';
import apiClient from '../api/apiClient';

const ChatContext = createContext(null);

export const ChatProvider = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeCoffee, setActiveCoffee] = useState(null); // { id, name, slug }
  const [messages, setMessages] = useState([
    {
      id: 'init-greeting',
      role: 'assistant',
      content:
        'Halo! Saya Barista Virtual Kopi Nusantara. Saya siap membantu Anda mengeksplorasi profil rasa, metode seduh terbaik, rekomendasi kopi ramah lambung, dan ensiklopedia kopi dari berbagai penjuru tanah air. Ada yang bisa saya bantu hari ini?',
      isInitial: true, // Mark static initial greeting so it is not included in history payload
    },
  ]);
  const [loading, setLoading] = useState(false);
  const [modelUsed, setModelUsed] = useState(null);

  const openWithCoffee = (coffee) => {
    setActiveCoffee({
      id: Number(coffee.id),
      name: coffee.name,
      slug: coffee.slug,
    });
    setIsOpen(true);
    // Add contextual greeting for this specific coffee
    setMessages((prev) => [
      ...prev,
      {
        id: `context-greeting-${coffee.id}-${Date.now()}`,
        role: 'assistant',
        content: `Anda sedang berkonsultasi mengenai ${coffee.name}. Silakan tanyakan karakteristik rasa, panduan seduh (manual brew), atau toleransi lambung dari kopi ini.`,
        isInitial: true, // Mark as initial guidance so it is omitted from history payload
      },
    ]);
  };

  const resetActiveCoffee = () => {
    setActiveCoffee(null);
  };

  const sendMessage = useCallback(
    async (text) => {
      const trimmedText = text?.trim();
      if (!trimmedText || loading) return;

      const userMsg = {
        id: `user-${Date.now()}`,
        role: 'user',
        content: trimmedText,
      };

      // Append user message to UI state immediately
      setMessages((prev) => [...prev, userMsg]);
      setLoading(true);

      // Build history payload:
      // Strictly max 6 latest valid messages (omit static initial greetings and error banners)
      const validHistory = messages
        .filter(
          (m) =>
            !m.isInitial &&
            !m.isError &&
            (m.role === 'user' || m.role === 'assistant') &&
            typeof m.content === 'string' &&
            m.content.trim().length > 0
        )
        .slice(-6)
        .map((m) => ({
          role: m.role,
          content: m.content.trim(),
        }));

      // Ensure coffee_id is integer or null
      const coffeeId =
        activeCoffee && activeCoffee.id
          ? parseInt(activeCoffee.id, 10)
          : null;

      const payload = {
        message: trimmedText,
        coffee_id: Number.isInteger(coffeeId) ? coffeeId : null,
        history: validHistory,
      };

      try {
        const res = await apiClient.post('/chat', payload);
        const replyText =
          res.data?.reply || 'Maaf, saya tidak menerima respons yang valid.';
        setModelUsed(res.data?.model || null);

        setMessages((prev) => [
          ...prev,
          {
            id: `assistant-${Date.now()}`,
            role: 'assistant',
            content: replyText,
          },
        ]);
      } catch (err) {
        console.error('Chat error:', err.response?.data || err.message);
        const errMsg =
          err.response?.data?.reply ||
          err.response?.data?.message ||
          'Mohon maaf, terjadi kendala saat menghubungi Barista AI. Silakan coba lagi.';

        setMessages((prev) => [
          ...prev,
          {
            id: `error-${Date.now()}`,
            role: 'assistant',
            content: errMsg,
            isError: true, // Marked as error so it won't be sent in subsequent history
          },
        ]);
      } finally {
        setLoading(false);
      }
    },
    [activeCoffee, loading, messages]
  );

  const clearChat = () => {
    setMessages([
      {
        id: `reset-greeting-${Date.now()}`,
        role: 'assistant',
        content:
          'Percakapan telah direset. Silakan tanyakan hal apapun mengenai kopi Nusantara.',
        isInitial: true,
      },
    ]);
  };

  return (
    <ChatContext.Provider
      value={{
        isOpen,
        setIsOpen,
        activeCoffee,
        openWithCoffee,
        resetActiveCoffee,
        messages,
        loading,
        modelUsed,
        sendMessage,
        clearChat,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
};

export const useChat = () => {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChat must be used within a ChatProvider');
  }
  return context;
};
