import url from "../../utils/index";

export const incluirVenda = async (payload) => {
  let status = 200;
  let dados = [];
  let mensagem = ''
  let validado = false;
  await url
    .post("/vendas/inserir", { payload })
    .then((response) => {
      status = response.status;
      mensagem = response.data.confirmados.map((lista) => lista.mensagem);
      validado = response.data.confirmados.map((lista) => lista.validado);
    })
    .catch((error) => {
      status = error.response?.status;
      dados = error.response?.data.erros;
    });
  return { mensagem, status, validado };
};

export const criarOrder = async (payload, idempotencyKey) => {
  let status = 200;
  let mensagem = '';
  let dados = null;

  await url
    .post("/orders/create", payload, {
      headers: {
        'Idempotency-Key': idempotencyKey
      }
    })
    .then((response) => {
      status = response.status;
      mensagem = 'Pedido criado com sucesso';
      dados = response.data;
    })
    .catch((error) => {
      status = error.response?.status || 500;
      mensagem = error.response?.data?.mensagem || 'Erro ao criar pedido';
    });

  return { mensagem, status, dados };
};
