import AlunoService from "../service/services.js";

const AlunoController = {
  async listar(req, res, next) {
    try {
      const alunos = await AlunoService.listar();

      return res.status(200).json({
        total: alunos.length,
        dados: alunos
      });
    } catch (err) {
      next(err);
    }
  },
  async buscarPorId(req, res, next) {
    try {
      const id = req.params.id;

      const resultado = await AlunoService.buscarPorId(id);

      if (!resultado.sucesso) {
        return res
          .status(resultado.status)
          .json({
            sucesso: false,
            mensagem: resultado.mensagem
          });
      }

      return res.status(200).json({
        sucesso: true,
        dados: resultado.aluno
      });
    } catch (err) {
      next(err)
    }
  },
  async cadastrar(req, res, next) {
    try {
      const dados = req.body;
      const resultado = await AlunoService.cadastrar(dados);
      if (!resultado.sucesso) {
        return res.status(resultado.status).json({
          sucesso: false,
          mensagem: resultado.mensagem
        });
      }

      return res.status(201).json({
        sucesso: true,
        mensagem: "Aluno cadastrado com sucesso",
        dados: resultado.aluno
      })
    } catch (err) {
      next(err)
    }
  },
  async atualizar(req, res, next) {
    try {
      const id = req.params.id;

      const dados = req.body;

      const resultado =
        await AlunoService.atualizar(id, dados);

      if (!resultado.sucesso) {
        return res
          .status(resultado.status)
          .json({
            sucesso: false,
            mensagem: resultado.mensagem
          });
      }

      return res.status(200).json({
        sucesso: true,
        mensagem: "Aluno atualizado com sucesso.",
        dados: resultado.aluno
      });
    } catch (err) {
      next(err)
    }
  },
  async remover(req, res, next) {
    try {
      const id = req.params.id;
      const resultado =
        await AlunoService.remover(id);

      if (!resultado.sucesso) {
        return res
          .status(resultado.status)
          .json({
            sucesso: false,
            mensagem: resultado.mensagem
          });
      }

      return res.status(200).json({
        sucesso: true,
        mensagem: "Aluno excluído com sucesso.",
        dados: resultado.aluno
      })
    } catch (err) {
      next(err)
    }
  }
};

export default AlunoController;