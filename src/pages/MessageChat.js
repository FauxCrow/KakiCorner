import React from 'react';
import AccessibilityBar from '../components/AccessibilityBar';
import chatData from "../content/chats.json";
// import eventData from "../content/events.json";
// import profileData from "../content/profile.json";
import { getEvents, getProfiles } from "../utils/db";
import { useParams, useNavigate } from 'react-router-dom';
import MessageCard from '../components/MessageCard';
import { Send } from 'lucide-react';
import { useEffect, useState, useRef } from "react";
import ActionButton from "../components/ActionButton";
import ActivityIcon from "../components/ActivityIcon";
import { useTranslation } from 'react-i18next';

function MessageChat() {
  const { t } = useTranslation();
  const { id } = useParams();
  const navigate = useNavigate();
  const messagesEndRef = useRef(null);

  const chats = chatData.chats || [];
  // const events = JSON.parse(localStorage.getItem("events")) || eventData.events;
  // const profiles = JSON.parse(localStorage.getItem("profiles")) || profileData.profiles;
  const events = getEvents();
  const profiles = getProfiles();

  const chat = chats.find((c) => c.id === Number(id)) || chats[0];
  const event = events.find((e) => e.id === Number(id)) || events[0];

  const storageKey = `chat_history_${chat.id}`;

  const [chatHistory, setChatHistory] = useState(() => {
    const savedChats = localStorage.getItem(storageKey);
    return savedChats ? JSON.parse(savedChats) : (chat.chat_history || []);
  });
  
  const [inputText, setInputText] = useState('');

  const handleSendMessage = () => {
    if (!inputText.trim()) return;

    const now = new Date();
    const day = String(now.getDate()).padStart(2, '0');
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const year = now.getFullYear();
    const dateStr = `${day}/${month}/${year}`;

    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const timeStr = `${hours}:${minutes}`;

    const newMsg = {
      speaker_id: Number(id),
      text: inputText.trim(),
      date: dateStr,
      time: timeStr
    };

    const updatedHistory = [...chatHistory, newMsg];

    localStorage.setItem(storageKey, JSON.stringify(updatedHistory));

    setChatHistory(updatedHistory);
    setInputText('');

    window.location.reload();
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatHistory]);

  return <div className="flex flex-col h-[100dvh] w-full overflow-hidden text-base">
    <AccessibilityBar></AccessibilityBar>

    <div className="py-4 px-4 flex flex-col gap-y-4 w-full mx-auto max-w-md">
      <ActionButton id="back-button" translate="no" title={t('back')} className="notranslate w-fit text-left" onClick={() => navigate(`/messages`)} />
      <div className="flex items-center w-full gap-6">
        {/* <div className="w-12 h-12 bg-stone-200 rounded-full flex items-center justify-center flex-shrink-0">
          <img></img>
        </div> */}
        <ActivityIcon tag={event.tag} size={24} className="w-12 h-12 rounded-full" />
        <h1 className="font-heading text-left text-lg font-bold">{event.title}</h1>
      </div>
    </div>

    <main className="flex-1 px-4 overflow-y-auto min-h-0 flex flex-col gap-y-4 w-full mx-auto max-w-md">
        {chatHistory.length > 0 ? (
          chatHistory.map((msg, index) => {
            const prevMsg = chatHistory[index - 1];
            const showDateDivider = !prevMsg || prevMsg.date !== msg.date;
            const speakerProfile = profiles.find((p) => p.id === msg.speaker_id);

            return (
              <React.Fragment key={index}>
                {showDateDivider && (
                  <div className="flex justify-center">
                    <span className="bg-stone-200 text-stone-600 text-xs font-medium px-3 py-1 rounded-full shadow-sm">
                      {msg.date}
                    </span>
                  </div>
                )}
                
                <MessageCard user={msg.speaker_id} name={msg.speaker_id === Number(id) ? "You" : speakerProfile?.name || "Unknown"} time={msg.time} chat={msg.text} />
              </React.Fragment>
            );
          })
        ) : (
          <p className="text-stone-500">No messages yet.</p>
        )}

        <div ref={messagesEndRef} />
      </main>

    <footer className="w-full p-4 z-50 bg-white shadow-sm flex-shrink-0 flex items-center gap-2 mx-auto max-w-md">
        <textarea id="message" rows="1" value={inputText} onChange={(e) => setInputText(e.target.value)} onKeyDown={(e) => {if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSendMessage(); }}}
          className="notranslate rounded-xl border border-2 border-stone-200 text-heading text-sm block w-full p-3 placeholder:text-stone-400 resize-none focus:outline-none whitespace-nowrap overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]" 
          translate="no"
          placeholder={t('type')}
        ></textarea>
        
        <button className="bg-stone-400 text-white p-3 rounded-full flex items-center justify-center flex-shrink-0 transition-colors shadow-md" onClick={handleSendMessage} >
          <Send size={18} />
        </button>
      </footer>
  </div>;
}
export default MessageChat;