import { jest } from '@jest/globals';
import { criarOperacoesUsuario } from '../bd/operacoes.js';

const usuarios = [
    { id: 1, nome: 'Ana Silva', senha: 'Ana#2026!Pass', papel: 'adm' },
    { id: 2, nome: 'Bruno Costa', senha: 'B1uN0_c0st4', papel: 'usuário' }
];

test('testar login e senha válidos', async () => {
    const execute = jest.fn().mockResolvedValue([[usuarios[0]]]);
    const operacoes = criarOperacoesUsuario({ execute });

    const usuario = await operacoes.buscarUsuarioPorEmail('ana.silva@example.com');
    expect(usuario.nome).toBe('Ana Silva');
    expect(usuario.senha).toBe('Ana#2026!Pass');
});

test('retornar todos os usuários', async () => {
    const operacoes = criarOperacoesUsuario({ 
        execute: jest.fn().mockResolvedValue([usuarios]) 
    });
    await expect(operacoes.listarUsuarios()).resolves.toHaveLength(2);
});

test('retornar apenas usuários administradores', async () => {
    const operacoes = criarOperacoesUsuario({ 
        execute: jest.fn().mockResolvedValue([[usuarios[0]]]) 
    });
    await expect(operacoes.listarAdministradores()).resolves.toEqual([usuarios[0]]);
});

test('retornar apenas usuários não administradores', async () => {
    const operacoes = criarOperacoesUsuario({ 
        execute: jest.fn().mockResolvedValue([[usuarios[1]]])
     });
    await expect(operacoes.listarNaoAdministradores()).resolves.toEqual([usuarios[1]]);
});
