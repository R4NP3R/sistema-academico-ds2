import AlunoModel from "../model/aluno-model.js";
import alunoRepository from "../repository/aluno-repository.js";


const AlunoService = {

  async listar() {
    return alunoRepository.listar();
  },

  async buscarPorId(id) {
    const idNumerico =
      AlunoModel.converterId(id);

    if (idNumerico === null) {
      return {
        sucesso: false,
        status: 400,
        mensagem: "Informe um ID válido"
      }
    }

    const aluno =
      await alunoRepository.buscarPorId(
        idNumerico
      );

    if (!aluno) {
      return {
        sucesso: false,
        status: 404,
        mensagem: 'Aluno não encontrado.'
      }
    }

    return {
      sucesso: true,
      status: 200,
      aluno
    }
  },

  async cadastrar(dados) {
    const validacao =
      AlunoModel.validarDados(dados);

    if (!validacao.sucesso) {
      return validacao;
    }

    const alunoExistente =
      await alunoRepository.BuscarPorRa(
        validacao.dados.ra
      );

    if (alunoExistente) {
      return {
        sucesso: false,
        status: 409,
        mensagem: "Já existe um aluno com esse RA"
      };
    }

    const aluno =
      await alunoRepository.cadastrar(
        validacao.dados
      )

    return {
      sucesso: true,
      status: 201,
      aluno
    }
  },
  async atualizar(id, dados) {
    const idNumerico =
      AlunoModel.converterId(id);

    if (idNumerico === null) {
      return {
        sucesso: false,
        status: 400,
        mensagem: "Informe um ID válido."
      }
    }

    const AlunoAtual =
      await alunoRepository.buscarPorId(idNumerico);

    if (!AlunoAtual) {
      return {
        sucesso: false,
        status: 404,
        mensagem: "Aluno não encontrado."
      };
    }

    const validacao =
      AlunoModel.validarDados(dados);

    if (!validacao.sucesso) {
      return validacao;
    }

    const raExistente =
      await alunoRepository.BuscarPorRa(
        validacao.dados.ra,
        idNumerico
      )

    if (raExistente) {
      return {
        sucesso: false,
        status: 409,
        mensagem: "Já existe um aluno com esse RA."
      };
    }

    const aluno =
      await alunoRepository.atualizar(
        idNumerico,
        validacao.dados
      )

    return {
      sucesso: true,
      status: 200,
      aluno
    };
  },

  async remover(id) {
    const idNumerico =
      AlunoModel.converterId(id);

    if (idNumerico === null) {
      return {
        sucesso: false,
        status: 400,
        mensagem: "Informe um ID válido."
      }
    }

    const aluno =
      await alunoRepository.buscarPorId(
        idNumerico
      );

    if (!aluno) {
      return {
        sucesso: false,
        status: 404,
        mensagem: "Aluno não encontrado"
      };
    }

    await alunoRepository.remover(idNumerico);

    return {
      sucesso: true,
      status: 200,
      aluno
    }
  }
}

export default AlunoService;