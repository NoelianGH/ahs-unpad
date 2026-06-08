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

  function initAdminChat() {
    var container = document.getElementById('ahs-gemini-admin-chat');
    if (!container) {
      return;
    }

    container.innerHTML = '
      <div class="ahs-gemini-chat-header">
        <h3>Chatbot Admin Tester</h3>
        <p>Uji coba prompt sebagai admin.</p>
      </div>
      <div id="ahs-gemini-admin-messages" class="ahs-gemini-chat-messages"></div>
      <form id="ahs-gemini-admin-chat-form" class="ahs-gemini-chat-form">
        <input type="text" id="ahs-gemini-admin-chat-input" placeholder="Ketik pesan untuk chat..." />
        <button type="submit">Kirim</button>
      </form>';

    var form = document.getElementById('ahs-gemini-admin-chat-form');
    var input = document.getElementById('ahs-gemini-admin-chat-input');
    var messages = document.getElementById('ahs-gemini-admin-messages');

    var welcome = createMessageBubble('assistant', 'Selamat datang di tester chatbot Academic Health System (AHS). Anda dapat mengetes prompt di sini.');
    messages.appendChild(welcome);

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

      fetch(AHS_Gemini_Admin.restUrl + '/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-WP-Nonce': AHS_Gemini_Admin.nonce,
        },
        body: JSON.stringify({ prompt: prompt }),
      })
        .then(function (response) {
          return response.json();
        })
        .then(function (data) {
          messages.removeChild(loadingBubble);
          var text = data.output || data.message || 'Tidak ada respons.';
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

  document.addEventListener('DOMContentLoaded', initAdminChat);
})();
