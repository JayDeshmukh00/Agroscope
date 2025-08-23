import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';

// --- ICONS ---
const SendIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>;
const BotIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-6-3a2 2 0 11-4 0 2 2 0 014 0zm-2 4a5 5 0 00-4.546 2.916A5.986 5.986 0 0010 14a5.986 5.986 0 004.546-2.084A5 5 0 0010 11z" clipRule="evenodd" /></svg>;
const UserIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" /></svg>;

const Chatbot = () => {
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState('');
    const [language, setLanguage] = useState('english'); // 'english' or 'hindi'
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef(null);

    useEffect(() => {
        const initialMessage = language === 'hindi'
            ? 'नमस्ते! मैं आपका एग्रो असिस्टेंट हूँ। मैं आपकी कैसे मदद कर सकता हूँ?'
            : 'Hello! I am your Agro Assistant. How can I help you today?';
        setMessages([{ role: 'assistant', content: initialMessage }]);
    }, [language]);

    const scrollToBottom = () => messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    useEffect(scrollToBottom, [messages]);

    const handleSend = async (e) => {
        e.preventDefault();
        if (!input.trim() || isLoading) return;

        const newMessages = [...messages, { role: 'user', content: input }];
        setMessages(newMessages);
        setInput('');
        setIsLoading(true);

        try {
            const token = localStorage.getItem('token');
            const config = { headers: { 'x-auth-token': token } };
            const body = { message: input, history: messages, language };
            const res = await axios.post(`${process.env.REACT_APP_API_URL}/api/chat`, body, config);
            setMessages([...newMessages, { role: 'assistant', content: res.data.reply }]);
        } catch (error) {
            const errorMessage = language === 'hindi' ? 'क्षमा करें, मुझे कनेक्ट करने में समस्या आ रही है।' : "Sorry, I'm having trouble connecting.";
            setMessages([...newMessages, { role: 'assistant', content: errorMessage }]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex flex-col h-[calc(100vh-15rem)] bg-white rounded-lg shadow-md">
            <div className="p-4 border-b flex justify-center space-x-4">
                <button onClick={() => setLanguage('english')} className={`px-4 py-2 rounded-lg text-sm font-medium ${language === 'english' ? 'bg-green-600 text-white' : 'bg-gray-200'}`}>English</button>
                <button onClick={() => setLanguage('hindi')} className={`px-4 py-2 rounded-lg text-sm font-medium ${language === 'hindi' ? 'bg-green-600 text-white' : 'bg-gray-200'}`}>हिन्दी</button>
            </div>
            <div className="flex-1 p-4 overflow-y-auto">
                {messages.map((msg, index) => (
                    <div key={index} className={`flex items-start mb-4 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                        {msg.role === 'assistant' && <div className="bg-green-500 p-2 rounded-full mr-3"><BotIcon /></div>}
                        <div className={`p-3 rounded-lg max-w-md ${msg.role === 'user' ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-800'}`}>
                            {msg.content}
                        </div>
                        {msg.role === 'user' && <div className="bg-blue-500 p-2 rounded-full ml-3"><UserIcon /></div>}
                    </div>
                ))}
                {isLoading && (
                    <div className="flex items-start mb-4 justify-start">
                         <div className="bg-green-500 p-2 rounded-full mr-3"><BotIcon /></div>
                        <div className="p-3 rounded-lg bg-gray-200">...</div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>
            <form onSubmit={handleSend} className="p-4 border-t flex items-center">
                <input
                    type="text"
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    placeholder={language === 'hindi' ? 'एक प्रश्न पूछें...' : 'Ask a question...'}
                    className="flex-1 p-3 border rounded-full focus:outline-none focus:ring-2 focus:ring-green-500"
                    disabled={isLoading}
                />
                <button type="submit" className="ml-3 p-3 bg-green-500 text-white rounded-full hover:bg-green-600 disabled:bg-gray-400" disabled={isLoading}>
                    <SendIcon />
                </button>
            </form>
        </div>
    );
};

export default Chatbot;
