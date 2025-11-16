// CHAT flotante (NO SE TOCÓ)
  useEffect(() => {
    if (document.getElementById("n8n-chat-script")) return;

    const link = document.createElement("link");
    link.id = "n8n-chat-style";
    link.rel = "stylesheet";
    link.href = "https://cdn.jsdelivr.net/npm/@n8n/chat/dist/style.css";
    document.head.appendChild(link);

    const script = document.createElement("script");
    script.id = "n8n-chat-script";
    script.type = "module";
    script.textContent = `
      import { createChat } from 'https://cdn.jsdelivr.net/npm/@n8n/chat/dist/chat.bundle.es.js';
      createChat({
        webhookUrl: 'https://chatenf.app.n8n.cloud/webhook/8fee68ab-336a-4679-99d3-379cf1395630/chat',
        target: '#n8n-chat',
        mode: 'window',
        defaultLanguage: 'es',
        initialMessages: [
          '¡Hola! 👋',
          'Mi nombre es Nathan. ¿En qué puedo ayudarte hoy?'
        ],
        i18n: {
          es: {
            title: '¡Hola! 👋',
            subtitle: 'Inicia un chat. Estamos aquí para ayudarte 24/7.',
            inputPlaceholder: 'Escribe tu pregunta...'
          }
        }
      });
    `;
    document.body.appendChild(script);