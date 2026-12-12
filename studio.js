const printStatus = document.querySelector('#print-status');

document.querySelectorAll('.object').forEach((button) => {
  const artwork = button.querySelector(':scope > img');
  const receipt = button.querySelector('.print-receipt');

  button.addEventListener('click', () => {
    button.classList.remove('is-moving', 'has-printed');
    // Commit the reset so repeated clicks replay both animations.
    void artwork.offsetWidth;
    button.classList.add('is-moving');

    if (receipt) {
      button.classList.add('has-printed');
      printStatus.textContent = '欢迎光临Ricky个人网站';
    }
  });

  artwork.addEventListener('animationend', () => button.classList.remove('is-moving'));
});
