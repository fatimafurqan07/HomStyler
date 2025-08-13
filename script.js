document.addEventListener('DOMContentLoaded', () => {
  const buttons = document.querySelectorAll('.container .btn-outline-secondary');
  const allCards = document.querySelectorAll('.row > .col-md-4');

  const showCardsByIndex = (indices) => {
    allCards.forEach((card, index) => {
      if (indices.includes(index)) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
    });
  };

  // Button 0: All
  buttons[0].addEventListener('click', () => {
    allCards.forEach(card => card.style.display = 'block');
  });

  // Button 1: Living Room (cards 0, 1, 2)
  buttons[1].addEventListener('click', () => {
    showCardsByIndex([0, 1, 2]);
  });

  // Button 2: Kitchen (cards 3, 4)
  buttons[2].addEventListener('click', () => {
    showCardsByIndex([3, 4]);
  });

  // Button 3: Bedroom (cards 5, 6, 7)
  buttons[3].addEventListener('click', () => {
    showCardsByIndex([5, 6, 7]);
  });

  // Button 4: Bathroom (cards 8, 9)
  buttons[4].addEventListener('click', () => {
    showCardsByIndex([8, 9]);
  });

  // Button 5: Contemporary Styles (cards 10, 11)
  buttons[5].addEventListener('click', () => {
    showCardsByIndex([10, 11]);
  });

  // Button 6: Elegant Look Styles (cards 12, 13, 14)
  buttons[6].addEventListener('click', () => {
    showCardsByIndex([12, 13, 14]);
  });
});
