document.addEventListener('DOMContentLoaded', () => {
    const bubbleContainer = document.querySelector('.bubble-container');
    const messages = ['Te amo', 'Mi amor', 'Eres mi todo', 'Mi vida', 'Te quiero'];

    function createBubble() {
        const bubble = document.createElement('div');
        bubble.classList.add('bubble');
        const size = Math.random() * 80 + 20;
        bubble.style.width = `${size}px`;
        bubble.style.height = `${size}px`;
        bubble.style.left = `${Math.random() * (bubbleContainer.offsetWidth - size)}px`;
        bubble.style.top = `${Math.random() * (bubbleContainer.offsetHeight - size)}px`;
        bubbleContainer.appendChild(bubble);

        bubble.addEventListener('click', () => {
            const message = document.createElement('span');
            message.classList.add('love-message');
            message.textContent = messages[Math.floor(Math.random() * messages.length)];
            
            const rect = bubble.getBoundingClientRect();
            message.style.left = `${rect.left + rect.width / 2}px`;
            message.style.top = `${rect.top + rect.height / 2}px`;
            
            document.body.appendChild(message);

            bubble.remove();

            setTimeout(() => {
                message.remove();
            }, 2000);
        });
    }

    setInterval(createBubble, 1000);
});