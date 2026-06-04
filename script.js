// Alternar entre Login e Cadastro
function showTab(tabName) {
    const buttons = document.querySelectorAll('.tab-btn');
    const forms = document.querySelectorAll('.form-content');
    
    buttons.forEach(btn => btn.classList.remove('active'));
    forms.forEach(form => form.classList.remove('active'));
    
    if (tabName === 'login') {
        buttons[0].classList.add('active');
        document.getElementById('login-form').classList.add('active');
    } else {
        buttons[1].classList.add('active');
        document.getElementById('cadastro-form').classList.add('active');
    }
}

// Obter usuários do localStorage
function getUsers() {
    const users = localStorage.getItem('usuarios');
    return users ? JSON.parse(users) : [];
}

// Salvar usuário no localStorage
function saveUser(user) {
    const users = getUsers();
    users.push(user);
    localStorage.setItem('usuarios', JSON.stringify(users));
}

// Verificar se e-mail já existe
function emailExists(email) {
    const users = getUsers();
    return users.some(user => user.email === email);
}

// Mostrar modal
function showModal(message, isError = false) {
    const modal = document.getElementById('modal');
    const modalMessage = document.getElementById('modal-message');
    
    modalMessage.textContent = message;
    modalMessage.style.color = isError ? '#e74c3c' : '#27ae60';
    modal.style.display = 'block';
    
    setTimeout(() => {
        modal.style.display = 'none';
    }, 3000);
}

// Fechar modal ao clicar no X
document.querySelector('.close').addEventListener('click', () => {
    document.getElementById('modal').style.display = 'none';
});

// Cadastro de usuário
document.getElementById('cadastro-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const nome = document.getElementById('cadastro-nome').value;
    const email = document.getElementById('cadastro-email').value;
    const senha = document.getElementById('cadastro-senha').value;
    const confirmar = document.getElementById('cadastro-confirmar').value;
    
    // Validações
    if (senha.length < 6) {
        showModal('A senha deve ter pelo menos 6 caracteres!', true);
        return;
    }
    
    if (senha !== confirmar) {
        showModal('As senhas não coincidem!', true);
        return;
    }
    
    if (emailExists(email)) {
        showModal('Este e-mail já está cadastrado!', true);
        return;
    }
    
    // Salvar usuário
    const newUser = { nome, email, senha };
    saveUser(newUser);
    
    showModal('Cadastro realizado com sucesso! Faça login.');
    
    // Limpar formulário
    this.reset();
    
    // Redirecionar para login após 2 segundos
    setTimeout(() => showTab('login'), 2000);
});

// Login de usuário
document.getElementById('login-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const email = document.getElementById('login-email').value;
    const senha = document.getElementById('login-senha').value;
    
    const users = getUsers();
    const user = users.find(u => u.email === email && u.senha === senha);
    
    if (user) {
        showModal(`Bem-vindo, ${user.nome}! Login realizado com sucesso.`);
        
        // Salvar sessão
        localStorage.setItem('usuarioLogado', JSON.stringify(user));
        
        // Limpar formulário
        this.reset();
        
        // Redirecionar após login (opcional)
        // window.location.href = 'dashboard.html';
    } else {
        showModal('E-mail ou senha incorretos!', true);
    }
});