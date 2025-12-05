const errors =  {
  ALUNO_CREATE_ERROR: {
    code: "[AL-CR]",
    message: "Não foi possível criar o aluno.",
  },

  ALUNO_UPDATE_ERROR: {
    code: "[AL-UP]",
    message: "Não foi possível atualizar o aluno.",
  },

  ALUNO_DELETE_ERROR: {
    code: "[AL-DL]",
    message: "Não foi possível remover o aluno.",
  },

  ALUNO_GET_ERROR: {
    code: "[AL-GT]",
    message: "Não foi possível recuperar o aluno.",
  },

  ALUNO_NOT_FOUND: {
    code: "[AL-NF]",
    message: "Aluno não encontrado.",
  },

  ALUNO_INVALID_DATA: {
    code: "[AL-IV]",
    message: "Os dados fornecidos para o aluno são inválidos.",
  },

  INTERNAL_SERVER_ERROR: {
    code: "[GEN-ER]",
    message: "Erro interno do servidor.",
  },
};

export { errors }