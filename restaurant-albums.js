(() => {
  for (const section of document.querySelectorAll('[data-restaurant-albums], [data-hotel-albums]')) {
    initializeAlbums(section);
  }

  function initializeAlbums(section) {
    let activeCard;
    let activeAlbum;

    function closeAlbum() {
      activeCard.setAttribute('aria-expanded', 'false');
      activeAlbum.hidden = true;
      activeCard = activeAlbum = undefined;
    }

    section.addEventListener('click', event => {
      const card = event.target.closest('button.restaurant-card[aria-controls]');
      if (card) {
        const wasOpen = card === activeCard;
        if (activeCard) closeAlbum();
        if (wasOpen) return;

        const album = document.getElementById(card.getAttribute('aria-controls'));
        activeCard = card;
        activeAlbum = album;
        card.setAttribute('aria-expanded', 'true');
        album.hidden = false;
        album.querySelector('h3').focus({ preventScroll: true });
        album.scrollIntoView({ block: 'start' });
      } else if (activeCard && event.target.closest('[data-close-album]')) {
        const returnTo = activeCard;
        closeAlbum();
        returnTo.focus();
      }
    });
  }
})();
