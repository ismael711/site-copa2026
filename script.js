// Dados das seleções por grupo
const grupos = {
    A: ['Uruguai', 'Argentina', 'Paraguai', 'Peru'],
    B: ['Brasil', 'Colômbia', 'Equador', 'Bolívia'],
    C: ['México', 'Jamaíca', 'Costa Rica', 'Surinã'],
    D: ['Canadá', 'Panamá', 'Trinidad e Tobago', 'Nicarágua'],
    E: ['Itália', 'Espanha', 'Suíça', 'Sérvia'],
    F: ['Países Baixos', 'Bélgica', 'Áustria', 'Romênia'],
    G: ['França', 'Dinamarca', 'Portugal', 'Eslováquia'],
    H: ['Alemanha', 'Inglaterra', 'Polônia', 'Eslovaquia'],
    I: ['Japão', 'Irã', 'Iraque', 'Vietnã'],
    J: ['Austrália', 'Coreia do Sul', 'China', 'Tailândia'],
    K: ['Marrocos', 'Egito', 'Nigéria', 'Camarões'],
    L: ['Senegal', 'Costa do Marfim', 'Argélia', 'Mali']
};

// Dados dos estádios
const estadios = [
    {
        nome: 'SoFi Stadium',
        cidade: 'Inglewood, California',
        pais: '🇺🇸'
    },
    {
        nome: 'MetLife Stadium',
        cidade: 'East Rutherford, New Jersey',
        pais: '🇺🇸'
    },
    {
        nome: 'Mercedes-Benz Superdome',
        cidade: 'New Orleans, Louisiana',
        pais: '🇺🇸'
    },
    {
        nome: 'AT&T Stadium',
        cidade: 'Arlington, Texas',
        pais: '🇺🇸'
    },
    {
        nome: 'Hard Rock Stadium',
        cidade: 'Miami, Florida',
        pais: '🇺🇸'
    },
    {
        nome: 'Arrowhead Stadium',
        cidade: 'Kansas City, Missouri',
        pais: '🇺🇸'
    },
    {
        nome: 'Estadio Azteca',
        cidade: 'Cidade do México',
        pais: '🇲🇽'
    },
    {
        nome: 'Estadio BBVA',
        cidade: 'Monterrey',
        pais: '🇲🇽'
    },
    {
        nome: 'Estádio Technológico de Monterrey',
        cidade: 'Monterrey',
        pais: '🇲🇽'
    },
    {
        nome: 'Estadio Akron',
        cidade: 'Guadalajara',
        pais: '🇲🇽'
    },
    {
        nome: 'BCE Place',
        cidade: 'Toronto',
        pais: '🇨🇦'
    },
    {
        nome: 'BC Place Stadium',
        cidade: 'Vancouver',
        pais: '🇨🇦'
    },
    {
        nome: 'Commonwealth Stadium',
        cidade: 'Edmonton',
        pais: '🇨🇦'
    },
    {
        nome: 'McMahon Stadium',
        cidade: 'Calgary',
        pais: '🇨🇦'
    },
    {
        nome: 'Olympic Stadium',
        cidade: 'Montreal',
        pais: '🇨🇦'
    },
    {
        nome: 'Investor\'s Group Field',
        cidade: 'Winnipeg',
        pais: '🇨🇦'
    }
];

// Função para renderizar grupos de seleções
function renderizarGrupos(filtro = 'todos') {
    const container = document.getElementById('gruposContainer');
    container.innerHTML = '';

    const gruposParaRender = filtro === 'todos' ? Object.keys(grupos) : [filtro];

    gruposParaRender.forEach(grupoLetra => {
        const selecoesDoGrupo = grupos[grupoLetra];
        
        const grupoElement = document.createElement('div');
        grupoElement.className = 'grupo';
        grupoElement.dataset.grupo = grupoLetra;
        grupoElement.innerHTML = `
            <h3>Grupo ${grupoLetra}</h3>
            <ul>
                ${selecoesDoGrupo.map(selecao => `<li>⚽ ${selecao}</li>`).join('')}
            </ul>
        `;
        
        container.appendChild(grupoElement);
    });
}

// Função para renderizar estádios
function renderizarEstadios() {
    const container = document.getElementById('stadiumsGrid');
    
    estadios.forEach(stadium => {
        const stadiumCard = document.createElement('div');
        stadiumCard.className = 'stadium-card';
        stadiumCard.innerHTML = `
            <h3>${stadium.nome}</h3>
            <p>${stadium.cidade}</p>
            <div class="stadium-country">${stadium.pais}</div>
        `;
        
        container.appendChild(stadiumCard);
    });
}

// Função para filtrar grupos
function filtrarGrupo(grupoLetra) {
    // Atualizar botões ativos
    document.querySelectorAll('.filtro-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    // Renderizar grupos filtrados
    renderizarGrupos(grupoLetra);
}

// Menu responsivo (Hamburger)
document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');

    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    // Fechar menu ao clicar em um link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });

    // Renderizar conteúdo
    renderizarGrupos();
    renderizarEstadios();

    // Smooth scroll para links internos
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Efeito de scroll na navegação
    window.addEventListener('scroll', () => {
        const header = document.querySelector('header');
        if (window.scrollY > 100) {
            header.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.2)';
        } else {
            header.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
        }
    });

    // Animação de entrada dos elementos
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.info-card, .grupo, .timeline-item, .stadium-card').forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(element);
    });
});

// Contadores animados para a seção de números
function animarContadores() {
    const elementos = document.querySelectorAll('.numero');
    
    elementos.forEach(elemento => {
        const valorFinal = parseInt(elemento.textContent);
        const duracao = 1000; // 1 segundo
        const incremento = valorFinal / (duracao / 16); // 60fps
        let valorAtual = 0;
        
        const interval = setInterval(() => {
            valorAtual += incremento;
            if (valorAtual >= valorFinal) {
                elemento.textContent = valorFinal;
                clearInterval(interval);
            } else {
                elemento.textContent = Math.floor(valorAtual);
            }
        }, 16);
    });
}

// Dark mode toggle (opcional)
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
}

// Verificar preferência de dark mode salva
if (localStorage.getItem('darkMode') === 'true') {
    document.body.classList.add('dark-mode');
}
