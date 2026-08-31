import { strict as assert } from 'assert';
import { jest } from '@jest/globals';
import { criarOperacoesUsuario } from '../bd/operacoes.js';

describe('Adicionar usuário', () => {
    it('insere os dados e retorna o id criado pelo MySQL', async () => {
        const execute = jest.fn().mockResolvedValue([{ insertId: 11 }]);
        const operacoes = criarOperacoesUsuario({ execute });
        const novoUsuario = { nome: 'João', email: 'joao@example.com' };

        const resultado = await operacoes.adicionarUsuario(novoUsuario);

        assert.deepStrictEqual(resultado, {
            sucesso: true,
            usuario: { id: 11, ...novoUsuario, senha: '', papel: 'usuário' }
        });
        expect(execute).toHaveBeenCalledWith(
            'INSERT INTO usuarios (nome, email, senha, papel) VALUES (?, ?, ?, ?)',
            ['João', 'joao@example.com', '', 'usuário']
        );
    });
});
