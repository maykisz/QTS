import { conexao } from './conexao.js';

const CAMPOS_ATUALIZAVEIS = ['nome', 'email', 'senha', 'papel'];

export function criarOperacoesUsuario(banco) {
    async function listarUsuarios() {
        const [usuarios] = await banco.execute('SELECT id, nome, email, senha, papel FROM usuarios ORDER BY id');
        return usuarios;
    }

    async function buscarUsuarioPorEmail(email) {
        const [usuarios] = await banco.execute(
            'SELECT id, nome, email, senha, papel FROM usuarios WHERE email = ?', [email]
        );
        return usuarios[0];
    }

    async function adicionarUsuario({ nome, email, senha = '', papel = 'usuário' }) {
        const [resultado] = await banco.execute(
            'INSERT INTO usuarios (nome, email, senha, papel) VALUES (?, ?, ?, ?)',
            [nome, email, senha, papel]
        );
        return { sucesso: true, usuario: { id: resultado.insertId, nome, email, senha, papel } };
    }

    async function removerUsuario(id) {
        const [resultado] = await banco.execute('DELETE FROM usuarios WHERE id = ?', [id]);
        return resultado.affectedRows > 0;
    }

    async function atualizarUsuario(id, novosDados) {
        const dados = Object.entries(novosDados).filter(([campo]) => CAMPOS_ATUALIZAVEIS.includes(campo));
        if (dados.length === 0) return undefined;

        // Os nomes de colunas vêm de uma lista permitida; somente valores são parâmetros SQL.
        const campos = dados.map(([campo]) => `${campo} = ?`).join(', ');
        const valores = [...dados.map(([, valor]) => valor), id];
        const [resultado] = await banco.execute(`UPDATE usuarios SET ${campos} WHERE id = ?`, valores);
        return resultado.affectedRows > 0 ? { id, ...Object.fromEntries(dados) } : undefined;
    }

    async function listarAdministradores() {
        const [usuarios] = await banco.execute(
            'SELECT id, nome, email, senha, papel FROM usuarios WHERE papel = ?', ['adm']
        );
        return usuarios;
    }

    async function listarNaoAdministradores() {
        const [usuarios] = await banco.execute(
            'SELECT id, nome, email, senha, papel FROM usuarios WHERE papel <> ?', ['adm']
        );
        return usuarios;
    }

    return { adicionarUsuario, atualizarUsuario, buscarUsuarioPorEmail, listarAdministradores, listarNaoAdministradores, listarUsuarios, removerUsuario };
}

const operacoes = criarOperacoesUsuario(conexao);

export const { adicionarUsuario, atualizarUsuario, buscarUsuarioPorEmail, listarAdministradores, listarNaoAdministradores, listarUsuarios, removerUsuario } = operacoes;
