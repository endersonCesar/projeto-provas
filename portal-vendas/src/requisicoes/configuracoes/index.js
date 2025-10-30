import url from "../../utils/index";

export const cadastrarCliente = async (payload) => {
  let status = 200;
  let mensagem = [];
  await url
    .post("/customers/create/", payload)
    .then((status, data) => {
      status = status;
      mensagem = 'Item cadastrado com sucesso';
    })
    .catch((error) => {
      status = error.response.status;
      mensagem = error.response.data.mensagem;
    });
  return { mensagem, status }
};

export const buscarCliente = async (setListaCliente) => {
  let status = 200;
  let dados = [];
  let mensagem = '';
  await url
    .get("/customers/search")
    .then((response) => {
      dados = response.data
      if (dados.cod_retorno === 0) {
        setListaCliente(dados.data);
      }
      console.log(dados);
    })
    .catch((error) => {
      status = error.response?.status
      mensagem = error.response?.data.mensagem
      setListaCliente(dados)
    });
  return { status, mensagem };
};

export const editarCliente = async (id, payload) => {
  let status = 200;
  let mensagem = [];
  await url
    .patch("/customers/update/" + id, payload)
    .then((status, data) => {
      status = status;
      mensagem = 'Item editado com sucesso';
    })
    .catch((error) => {
      status = error.response.status;
      mensagem = error.response.data.mensagem;
    });
  return { mensagem, status }
};
export const excluirCliente = async (payload) => {
  let status = 200;
  let mensagem = [];
  await url
    .delete("/customers/delete/" + payload)
    .then((status, data) => {
      status = status;
      mensagem = 'Item excluido com sucesso';
    })
    .catch((error) => {
      status = error.response.status;
      mensagem = error.response.data.mensagem;
    });

  return { mensagem, status }
};


export const cadastrarProduto = async (payload) => {
  let status = 200;
  let mensagem = [];
  await url
    .post("/products/create/", payload)
    .then((status, data) => {
      status = status;
      mensagem = 'Item cadastrado com sucesso';
    })
    .catch((error) => {
      status = error.response.status;
      mensagem = error.response.data.mensagem;
    });
  return { mensagem, status }
};
export const editarProduto = async (id, payload) => {
  let status = 200;
  let mensagem = [];
  await url
    .patch("/products/update/" + id, payload)
    .then((status, data) => {
      status = status;
      mensagem = 'Item editado com sucesso';
    })
    .catch((error) => {
      status = error.response.status;
      mensagem = error.response.data.mensagem;
    });
  return { mensagem, status }
};
export const excluirProduto = async (payload) => {
  let status = 200;
  let mensagem = [];
  await url
    .delete("/products/delete/" + payload)
    .then((status, data) => {
      status = status;
      mensagem = 'Item excluido com sucesso';
    })
    .catch((error) => {
      status = error.response.status;
      mensagem = error.response.data.mensagem;
    });

  return { mensagem, status }
};

export const buscarProduto = async (setListaProduto) => {
  let status = 200;
  let dados = [];
  let mensagem = '';
  await url
    .get("/products/search")
    .then((response) => {
      dados = response.data
      if (dados.cod_retorno === 0) {
        setListaProduto(dados.data);
      }
      console.log(dados);
    })
    .catch((error) => {
      status = error.response?.status
      mensagem = error.response?.data.mensagem
      setListaProduto(dados)
    });
  return { status, mensagem };
};