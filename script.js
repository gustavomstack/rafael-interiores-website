document.addEventListener("DOMContentLoaded", () => {
    console.log("DOM completamente carregado!");

    // ============================================================
    // INICIALIZAÇÃO DO AOS (Animate On Scroll)
    // ============================================================
    // Inicializa a biblioteca de animações se ela estiver carregada
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            easing: 'ease-in-out',
            once: true,
            offset: 100
        });
    } else {
        console.warn('AOS não definido. Verifique a importação do script.');
    }

    // ============================================================
    // LÓGICA DO MENU HAMBÚRGUER
    // ============================================================
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-list');
    const navLinks = document.querySelectorAll('.nav-list a');

    if (hamburger && navMenu) {
        // Evento para abrir e fechar o menu ao clicar no hambúrguer
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
            
            // Acessibilidade
            const expanded = hamburger.getAttribute('aria-expanded') === 'true' || false;
            hamburger.setAttribute('aria-expanded', !expanded);
        });

        // Evento para fechar o menu ao clicar em um link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
                hamburger.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // ============================================================
    // HEADER SCROLL EFFECT (Toque de qualidade)
    // ============================================================
    const header = document.querySelector('.site-header');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }

    // ============================================================
    // LÓGICA DO FORMULÁRIO DE ORÇAMENTO
    // ============================================================
    const form = document.getElementById('meuFormulario');
    const nomeInput = document.getElementById('nome');
    const whatsappInput = document.getElementById('whatsapp');
    const emailInput = document.getElementById('email');
    
    // Máscara para WhatsApp
    if (whatsappInput) {
        whatsappInput.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length > 11) value = value.slice(0, 11);
            
            if (value.length > 2) {
                value = `(${value.slice(0, 2)}) ${value.slice(2)}`;
            }
            if (value.length > 7) {
                value = `${value.slice(0, 9)}-${value.slice(9)}`;
            }
            e.target.value = value;
        });
    }

    if (form) {
        // Impede que o usuário digite números no campo nome
        if (nomeInput) {
            nomeInput.addEventListener('input', () => {
                nomeInput.value = nomeInput.value.replace(/[^a-zA-ZÀ-ÿ\s]/g, '');
            });
        }

        form.addEventListener('submit', (e) => {
            e.preventDefault();

            // Validação simples dos campos
            if (nomeInput && nomeInput.value.trim() === '') {
                alert('Por favor, insira um nome válido.');
                nomeInput.focus();
                return;
            }

            if (whatsappInput) {
                const whatsappValue = whatsappInput.value.replace(/\D/g, '');
                if (whatsappValue.length < 10) {
                    alert('Número de WhatsApp inválido. Mínimo de 10 dígitos.');
                    whatsappInput.focus();
                    return;
                }
            }

            if (emailInput) {
                const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailInput.value || !emailPattern.test(emailInput.value)) {
                    alert('Por favor, insira um endereço de e-mail válido.');
                    emailInput.focus();
                    return;
                }
            }

            // Simulação de envio bem-sucedido
            const responseModal = document.getElementById('response');
            if (responseModal) {
                responseModal.style.display = 'flex';
                setTimeout(() => {
                    responseModal.style.display = 'none';
                    form.reset();
                }, 3000);
            } else {
                alert('Obrigado! Recebemos seus dados.');
                form.reset();
            }
        });
    }
});
