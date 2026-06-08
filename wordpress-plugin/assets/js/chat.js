(function () {
  if (typeof window === 'undefined') {
    return;
  }

  function createMessageBubble(role, text) {
    var container = document.createElement('div');
    container.className = role === 'user' ? 'ahs-gemini-message ahs-gemini-message-user' : 'ahs-gemini-message ahs-gemini-message-assistant';

    var textEl = document.createElement('div');
    textEl.className = 'ahs-gemini-message-text';
    textEl.textContent = text;
    container.appendChild(textEl);

    return container;
  }

  function scrollToBottom(element) {
    element.scrollTop = element.scrollHeight;
  }

  function initChat() {
    var form = document.getElementById('ahs-gemini-chat-form');
    var input = document.getElementById('ahs-gemini-chat-input');
    var messages = document.getElementById('ahs-gemini-chat-messages');
    if (!form || !input || !messages) {
      return;
    }

    var welcome = createMessageBubble('assistant', 'Halo! Saya adalah chatbot Academic Health System (AHS). Saya di sini untuk membantu Anda dengan informasi kesehatan akademik dan umum. Silakan tanyakan apa saja.');
    messages.appendChild(welcome);
    scrollToBottom(messages);

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var prompt = input.value.trim();
      if (!prompt) {
        return;
      }

      var userBubble = createMessageBubble('user', prompt);
      messages.appendChild(userBubble);
      scrollToBottom(messages);
      input.value = '';

      var loadingBubble = createMessageBubble('assistant', 'Mengetik...');
      loadingBubble.classList.add('ahs-gemini-message-loading');
      messages.appendChild(loadingBubble);
      scrollToBottom(messages);

      fetch(AHS_Gemini_Chatbot.restUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-WP-Nonce': AHS_Gemini_Chatbot.nonce,
        },
        body: JSON.stringify({ prompt: prompt }),
      })
        .then(function (response) {
          return response.json();
        })
        .then(function (data) {
          messages.removeChild(loadingBubble);
          var text = data.output || data.message || 'Maaf, tidak ada respons.';
          var reply = createMessageBubble('assistant', text);
          messages.appendChild(reply);
          scrollToBottom(messages);
        })
        .catch(function () {
          messages.removeChild(loadingBubble);
          var errorBubble = createMessageBubble('assistant', 'Terjadi kesalahan saat memanggil chatbot.');
          messages.appendChild(errorBubble);
          scrollToBottom(messages);
        });
    });
  }

  document.addEventListener('DOMContentLoaded', initChat);
})();
