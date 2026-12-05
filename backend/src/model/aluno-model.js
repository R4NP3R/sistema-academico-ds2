const alunos = [];

const AlunoModel = {
  normalizarTexto(valor) {
    if (valor === null || valor === undefined) {
      return "";
    }

    return String(valor).trim();
  },

  validarEmail(email) {
    return email.includes("@") && email.includes(".");
  },

  converterId(id) {
    const idNumerico = Number(id);

    if (
      !Number.isInteger(idNumerico) ||
      idNumerico <= 0
    ) {
      return null;
    }

    return idNumerico;
  },
  validarDados(dados) {
    const aluno = {
      ra: AlunoModel.normalizarTexto(dados?.ra),
      nome: AlunoModel.normalizarTexto(dados?.nome),
      email: AlunoModel
              .normalizarTexto(dados?.email)
              .toLowerCase(),
      curso: AlunoModel.normalizarTexto(dados?.curso),
      turma: AlunoModel.normalizarTexto(dados?.turma),
    }
    if (
      aluno.ra === "" ||
      aluno.nome === "" ||
      aluno.email === "" ||
      aluno.curso === "" ||
      aluno.turma === ""
    ) {
      return {
        sucesso: false,
        status: 400,
        mensagem: "Todos os campos são obrigatórios."
      }
    }

    if (!AlunoModel.validarEmail(aluno.email)) {
      return {
        sucesso: false,
        status: 400,
        mensagem: "Informe um e-mail válido."
      };
    }

    return {
      sucesso: true,
      dados: aluno
    }

  },
  localizarIndicePorId(id) {
    const idNumerico = AlunoModel.converterId(id);

    if (idNumerico === null) {
      return -1;
    }

    return alunos.findIndex(
      aluno => aluno.id === idNumerico
    )
  },

  localizarPorRa(ra, idIgnorado = null) {
    return alunos.find(
      aluno => 
        aluno.ra === ra &&
        aluno.id !== idIgnorado
    );
  },
  gerarProximoId() {
    if (alunos.length === 0) {
      return 1;
    }

    const ids = alunos.map(
      aluno => aluno.id
    )

    const maiorId = Math.max(...ids) + 1;

    return maiorId;
  }
}

export default AlunoModel;