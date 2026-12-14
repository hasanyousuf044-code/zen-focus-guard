document.addEventListener('DOMContentLoaded', function() {
  const closeBtn = document.getElementById('closeBtn');

  if (closeBtn) {
    closeBtn.addEventListener('click', function() {
      chrome.runtime.sendMessage({ type: 'CLOSE_WELCOME' });
      window.close();
    });

    setTimeout(function() {
      closeBtn.classList.add('visible');
    }, 3000);
  }

  setTimeout(function() {
    try {
      window.close();
    } catch(e) {
      chrome.runtime.sendMessage({ type: 'CLOSE_WELCOME' });
    }
  }, 45000);

  chrome.runtime.onMessage.addListener(function(msg) {
    if (msg.type === 'CLOSE_WELCOME') {
      try { window.close(); } catch(e) {}
    }
  });
});
