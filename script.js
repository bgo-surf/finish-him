// Proteção contra DevTools
        (function() {
            'use strict';
            
            // Desabilita F12, Ctrl+Shift+I, Ctrl+U, etc.
            document.addEventListener('keydown', function(e) {
                if (e.key === 'F12' || 
                    (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'J' || e.key === 'C')) ||
                    (e.ctrlKey && e.key === 'U') ||
                    (e.ctrlKey && e.key === 'S')) {
                    e.preventDefault();
                    return false;
                }
            });

            // Desabilita menu de contexto
            document.addEventListener('contextmenu', function(e) {
                e.preventDefault();
                return false;
            });

            // Detecta DevTools
            let devtools = {open: false, orientation: null};
            const threshold = 160;
            
            setInterval(function() {
                if (window.outerHeight - window.innerHeight > threshold || 
                    window.outerWidth - window.innerWidth > threshold) {
                    if (!devtools.open) {
                        devtools.open = true;
                        console.clear();
                        document.body.innerHTML = '<div style="display:flex;justify-content:center;align-items:center;height:100vh;background:#000;color:#ff0000;font-size:2rem;">⚠️ Acesso Negado</div>';
                    }
                }
            }, 500);
        })();

        // Função para alternar tema
        function toggleTheme() {
            const body = document.body;
            const currentTheme = body.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            
            body.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
        }

        // Carregar tema salvo
        document.addEventListener('DOMContentLoaded', function() {
            const savedTheme = localStorage.getItem('theme') || 'dark';
            document.body.setAttribute('data-theme', savedTheme);
        });

        // Navegação entre páginas
        function showPage(pageName) {
            // Esconder todas as páginas
            const pages = document.querySelectorAll('.page-content');
            pages.forEach(page => page.style.display = 'none');
            
            // Mostrar página selecionada
            document.getElementById(pageName + '-page').style.display = 'block';
            
            // Atualizar links ativos
            const links = document.querySelectorAll('.navbar ul li a');
            links.forEach(link => link.classList.remove('active'));
            event.target.classList.add('active');
            
            // Se for a página do curso, mostrar a primeira seção
            if (pageName === 'curso') {
                showCourseSection('intro');
            }
            
            // Scroll para o topo
            scrollToTop();
        }

        // Navegação entre seções do curso
        function showCourseSection(sectionName) {
            // Esconder todas as seções do curso
            const sections = document.querySelectorAll('.course-section');
            sections.forEach(section => section.style.display = 'none');
            
            // Mostrar seção selecionada
            document.getElementById(sectionName + '-section').style.display = 'block';
            
            // Atualizar botões ativos
            const buttons = document.querySelectorAll('.nav-btn');
            buttons.forEach(btn => btn.classList.remove('active'));
            event.target.classList.add('active');
            
            // Scroll suave para o conteúdo
            document.querySelector('.course-content').scrollIntoView({ 
                behavior: 'smooth',
                block: 'start'
            });
        }

        // Função para scroll suave ao topo
        function scrollToTop() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }

        // Manipulador do formulário com validação de segurança
        function handleSubmit(event) {
            event.preventDefault();
            
            const form = event.target;
            const formData = new FormData(form);
            
            // Validação básica de segurança
            const nome = formData.get('nome').trim();
            const email = formData.get('email').trim();
            const assunto = formData.get('assunto').trim();
            const mensagem = formData.get('mensagem').trim();
            
            // Verificar se não há scripts maliciosos
            const dangerousPatterns = /<script|javascript:|on\w+=/i;
            const inputs = [nome, email, assunto, mensagem];
            
            if (inputs.some(input => dangerousPatterns.test(input))) {
                alert('⚠️ Conteúdo suspeito detectado. Mensagem bloqueada por segurança.');
                return;
            }
            
            // Simular envio (em produção, enviar para servidor)
            const submitBtn = form.querySelector('.submit-btn');
            const originalText = submitBtn.textContent;
            
            submitBtn.textContent = 'Enviando...';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                alert('✅ Mensagem enviada com sucesso! Entraremos em contato em breve.');
                form.reset();
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }, 2000);
        }

        // Proteção adicional contra cópia
        document.addEventListener('selectstart', function(e) {
            e.preventDefault();
        });

        document.addEventListener('dragstart', function(e) {
            e.preventDefault();
        });


// Transição suave ao carregar páginas
document.addEventListener("DOMContentLoaded", () => {
  document.body.classList.add("visible");
});

