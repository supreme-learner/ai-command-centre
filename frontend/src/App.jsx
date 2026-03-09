import { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Terminal } from 'lucide-react';

function App() {
  const [prompt, setPrompt] = useState('');
  const [messages, setMessages] = useState([
    { role: 'system', content: 'System initialized. Local Qwen 2.5 Coder (7B) online. Awaiting commands.' }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    const userMessage = { role: 'user', content: prompt };
    setMessages(prev => [...prev, userMessage]);
    setPrompt('');
    setIsLoading(true);

    try {
      const response = await fetch('http://localhost:5000/api/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: userMessage.content }),
      });

      const data = await response.json();

      if (data.error || !data.reply) {
          throw new Error(data.error || "Empty reply");
      }

      setMessages(prev => [...prev, { role: 'ai', content: data.reply }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'system', content: 'ERR: Connection to local AI failed. Is Ollama running?' }]);
    } finally {
      setIsLoading(false);
    }
  };

  // Custom, crash-proof Markdown parser for code blocks
  const renderMessageContent = (content) => {
    if (!content) return null;
    
    // Split the response by markdown code blocks (```)
    const parts = content.split('```');
    
    return parts.map((part, index) => {
      // Even indices are regular text
      if (index % 2 === 0) {
        return <div key={index} className="whitespace-pre-wrap leading-relaxed">{part}</div>;
      } 
      
      // Odd indices are code blocks
      const lines = part.split('\n');
      const language = lines[0].trim(); // First line after ``` is usually the language name
      const code = lines.slice(1).join('\n').replace(/\n$/, ''); // The rest is the actual code
      
      return (
        <div key={index} className="relative my-4 rounded-md overflow-hidden border border-gray-700 shadow-sm">
          {/* Code block header */}
          <div className="bg-gray-900 text-gray-400 text-xs px-4 py-1.5 border-b border-gray-800 flex justify-between items-center font-mono">
            <span>{language || 'code'}</span>
          </div>
          {/* Code block body */}
          <pre className="p-4 bg-[#0a0a0f] overflow-x-auto text-sm font-mono text-gray-300">
            <code>{code}</code>
          </pre>
        </div>
      );
    });
  };

  return (
    <div className="flex h-screen w-full bg-darkBg items-center justify-center p-4">
      <div className="flex flex-col w-full max-w-4xl h-[90vh] bg-panelBg rounded-xl border border-gray-800 shadow-2xl overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center px-6 py-4 border-b border-gray-800 bg-[#0d0d12]">
          <Terminal className="w-5 h-5 text-accent mr-3" />
          <h1 className="text-lg font-semibold tracking-wide text-gray-200">Local AI Command Center</h1>
          <div className="ml-auto flex space-x-2">
            <span className="flex h-3 w-3 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)] animate-pulse"></span>
          </div>
        </div>

        {/* Chat Log */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-thin scrollbar-thumb-gray-700">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`flex max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'} w-full`}>
                
                {/* Avatar */}
                <div className={`flex items-center justify-center h-8 w-8 rounded-md shrink-0 ${
                  msg.role === 'user' ? 'bg-accent ml-3' : msg.role === 'system' ? 'bg-red-900 mr-3' : 'bg-gray-700 mr-3'
                }`}>
                  {msg.role === 'user' ? <User size={16} /> : <Bot size={16} />}
                </div>

                {/* Message Bubble */}
                <div className={`px-4 py-3 rounded-lg text-sm overflow-x-auto ${
                  msg.role === 'user' 
                    ? 'bg-accent text-white rounded-tr-none' 
                    : msg.role === 'system'
                    ? 'bg-red-900/20 text-red-400 border border-red-900/50 rounded-tl-none font-mono'
                    : 'bg-gray-800 text-gray-200 rounded-tl-none border border-gray-700 w-full'
                }`}>
                  {/* Call our custom, safe rendering function */}
                  {msg.role !== 'ai' ? (
                    <div className="whitespace-pre-wrap">{msg.content}</div>
                  ) : (
                    renderMessageContent(msg.content)
                  )}
                </div>
              </div>
            </div>
          ))}
          
          {/* Loading Animation */}
          {isLoading && (
            <div className="flex justify-start">
              <div className="flex items-center justify-center h-8 w-8 rounded-md shrink-0 bg-gray-700 mr-3">
                <Bot size={16} className="animate-pulse" />
              </div>
              <div className="px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 rounded-tl-none flex items-center">
                <span className="flex space-x-1">
                  <div className="h-2 w-2 bg-gray-500 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                  <div className="h-2 w-2 bg-gray-500 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                  <div className="h-2 w-2 bg-gray-500 rounded-full animate-bounce"></div>
                </span>
              </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 bg-[#0d0d12] border-t border-gray-800">
          <form onSubmit={handleSubmit} className="flex relative">
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Ask Qwen to write some code..."
              className="w-full bg-gray-900 text-gray-200 border border-gray-700 rounded-lg pl-4 pr-12 py-3 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all"
              disabled={isLoading}
            />
            <button 
              type="submit" 
              disabled={isLoading || !prompt.trim()}
              className="absolute right-2 top-2 p-1.5 bg-accent hover:bg-indigo-500 text-white rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send size={18} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default App;