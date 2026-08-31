const demandas = [
  { nome: 'Verificar login e senha', 
    arquivo: 'test/opc.test.js', 
    testes: '1 teste aprovado', 
    codigo: `test('testar login e senha válidos', async () => {
      const execute = jest.fn().mockResolvedValue([[usuarios[0]]]);
      const operacoes = criarOperacoesUsuario({ execute });
      const usuario = await operacoes.buscarUsuarioPorEmail('ana.silva@example.com');
      expect(usuario.nome).toBe('Ana Silva');
      expect(usuario.senha).toBe('Ana#2026!Pass');
    });` },

    { nome: 'Retornar todos os usuários', 
      arquivo: 'test/opc.test.js', 
      testes: '1 teste aprovado', 
      codigo: `test('retornar todos os usuários', async () => {
        const operacoes = criarOperacoesUsuario({
          execute: jest.fn().mockResolvedValue([usuarios])
        });
        await expect(operacoes.listarUsuarios()).resolves.toHaveLength(2);
      });` },

  { nome: 'Retornar apenas administradores', 
    arquivo: 'test/opc.test.js', 
    testes: '1 teste aprovado', 
    codigo: `test('retornar apenas usuários administradores', async () => {
      const operacoes = criarOperacoesUsuario({
        execute: jest.fn().mockResolvedValue([[usuarios[0]]])
      });
      await expect(operacoes.listarAdministradores()).resolves.toEqual([usuarios[0]]);
    });` },

  { nome: 'Retornar apenas não administradores', 
    arquivo: 'test/opc.test.js', 
    testes: '1 teste aprovado', 
    codigo: `test('retornar apenas usuários não administradores', async () => {
      const operacoes = criarOperacoesUsuario({
        execute: jest.fn().mockResolvedValue([[usuarios[1]]])
      });
      await expect(operacoes.listarNaoAdministradores()).resolves.toEqual([usuarios[1]]);
    });` },

  { nome: 'Incluir um novo usuário',
     arquivo: 'test/addUser.test.js', 
     testes: '2 testes aprovados', 
     codigo: `it('insere os dados e retorna o id criado pelo MySQL', async () => {
      const execute = jest.fn().mockResolvedValue([{ insertId: 11 }]);
      const operacoes = criarOperacoesUsuario({ execute });
      const novoUsuario = { nome: 'João', email: 'joao@example.com' };
      const resultado = await operacoes.adicionarUsuario(novoUsuario);
      assert.deepStrictEqual(resultado.usuario, {
        id: 11, ...novoUsuario, senha: '', papel: 'usuário'
      });
    });` },

  { nome: 'Apagar um usuário', 
    arquivo: 'test/deleteUser.test.js', 
    testes: '2 testes aprovados', 
    codigo: `it('remove um usuário existente', async () => {
      const execute = jest.fn().mockResolvedValue([{ affectedRows: 1 }]);
      const operacoes = criarOperacoesUsuario({ execute });
      await expect(operacoes.removerUsuario(1)).resolves.toBe(true);
      expect(execute).toHaveBeenCalledWith('DELETE FROM usuarios WHERE id = ?', [1]);
    });` },

  { nome: 'Atualizar os dados de um usuário', 
    arquivo: 'test/updateUser.test.js', 
    testes: '2 testes aprovados', 
    codigo: `it('atualiza somente os campos permitidos', async () => {
      const execute = jest.fn().mockResolvedValue([{ affectedRows: 1 }]);
      const operacoes = criarOperacoesUsuario({ execute });
      await expect(operacoes.atualizarUsuario(1, { nome: 'João Silva', papel: 'adm' }))
        .resolves.toEqual({ id: 1, nome: 'João Silva', papel: 'adm' });
    });` }
];

const lista = document.querySelector('#tests');
const dialogo = document.querySelector('#code-dialog');

lista.innerHTML = demandas.map((demanda, indice) => `<button class="test" data-index="${indice}" type="button">
  <span class="number">${String(indice + 1).padStart(2, '0')}</span>
  <strong>${demanda.nome}</strong><span class="suite">${demanda.testes}</span><span class="passed">✓</span>
</button>`).join('');

lista.addEventListener('click', ({ target }) => {
  const card = target.closest('.test');
  if (!card) return;
  const demanda = demandas[card.dataset.index];
  document.querySelector('#dialog-suite').textContent = demanda.testes;
  document.querySelector('#dialog-title').textContent = demanda.nome;
  document.querySelector('#dialog-file').textContent = demanda.arquivo;
  document.querySelector('#dialog-code').textContent = demanda.codigo;
  dialogo.showModal();
});

document.querySelector('.close').addEventListener('click', () => dialogo.close());
dialogo.addEventListener('click', event => { if (event.target === dialogo) dialogo.close(); });
