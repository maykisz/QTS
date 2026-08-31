import { jest } from '@jest/globals';
import { criarOperacoesUsuario } from '../bd/operacoes.js';

describe('Atualização de usuário', () => {
    it('atualiza somente os campos permitidos', async () => {
        const execute = jest.fn().mockResolvedValue([{ affectedRows: 1 }]);
        const operacoes = criarOperacoesUsuario({ execute });

        await expect(operacoes.atualizarUsuario(1, { nome: 'João Silva', papel: 'adm' }))
            .resolves.toEqual({ id: 1, nome: 'João Silva', papel: 'adm' });
        expect(execute).toHaveBeenCalledWith(
            'UPDATE usuarios SET nome = ?, papel = ? WHERE id = ?',
            ['João Silva', 'adm', 1]
        );
    });
});
