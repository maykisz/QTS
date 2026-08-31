import { jest } from '@jest/globals';
import { criarOperacoesUsuario } from '../bd/operacoes.js';

describe('Exclusão de usuário', () => {
    it('remove um usuário existente', async () => {
        const execute = jest.fn().mockResolvedValue([{ affectedRows: 1 }]);
        const operacoes = criarOperacoesUsuario({ execute });

        await expect(operacoes.removerUsuario(1)).resolves.toBe(true);
        expect(execute).toHaveBeenCalledWith('DELETE FROM usuarios WHERE id = ?', [1]);
    });
});
