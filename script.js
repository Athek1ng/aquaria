function createBubble() {
    const container = document.getElementById('bubble-container');
    const bubble = document.createElement('span');
    bubble.classList.add('bubble');

    const size = Math.random() * 40 + 10 + 'px';
    bubble.style.width = size;
    bubble.style.height = size;
    bubble.style.left = Math.random() * 100 + 'vw';

    const duration = Math.random() * 6 + 4 + 's';
    bubble.style.animationDuration = duration;

    container.appendChild(bubble);

    setTimeout(() => {
        bubble.remove();
    }, parseFloat(duration) * 1000);
}

setInterval(createBubble, 300);

function iniciarVidaPeixe(peixe) {
    let posicaoAtualX = 0;

    function moverPeixe() {
        // Limita o movimento dentro da área visível do container
        const novaX = Math.random() * (window.innerWidth - peixe.clientWidth);
        const novaY = Math.random() * (window.innerHeight * 0.7 - peixe.clientHeight);

        const duracaoNado = Math.random() * 4 + 3; 
        peixe.style.transition = `left ${duracaoNado}s linear, top ${duracaoNado}s linear, transform 0.5s`;

        // Lógica de virar o corpo
        if (novaX > posicaoAtualX) {
            peixe.style.transform = "scaleX(1)";  // Direita
        } else {
            peixe.style.transform = "scaleX(-1)"; // Esquerda
        }

        peixe.style.left = `${novaX}px`;
        peixe.style.top = `${novaY}px`;

        posicaoAtualX = novaX;

        setTimeout(moverPeixe, duracaoNado * 1000);
    }

    // Início levemente atrasado para não todos começarem juntos
    setTimeout(moverPeixe, Math.random() * 2000);
}

// Seleciona todos os peixes (incluindo o Mario)
document.querySelectorAll('.peixe').forEach(peixe => {
    iniciarVidaPeixe(peixe);
});

