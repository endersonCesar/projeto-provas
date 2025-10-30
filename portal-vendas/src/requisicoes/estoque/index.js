import url from "../../utils/index";

export const incluirEstoque = async (payload) => {
  let status = 200;
  let dados = [];
  let mensagem =''
  const {
    produtoId,
    marcaId,
    tamanho,
    caracteristica,
    totalPecas,
    valorUnitario,

  } = payload;
  await url
    .post("/estoque/inserir", {
      produtoId: produtoId,
      marcaId: marcaId,
      tamanho: tamanho,
      caracteristica: caracteristica,
      totalPecas: totalPecas,
      valorUnitario: valorUnitario,
      usuarioInclusao:'enderson',
    })
    .then((response) => {
      status = error.response.status;
      mensagem = error.response.data.erros.map((lista) => lista.mensagem);
    })
    .catch((error) => {
      status = error.response?.status;
      dados = error.response?.data.erros;
    });
  return { mensagem, status };
};


export const buscarEstoque= async (setListaEstoque,situacao) => {
  let status =200;
  let dados  = [];
  
  await url
    .post("/estoque/buscar",{
      situacao:situacao
    })
    .then((response) => {
        dados = response.data.confirmados[0]

        setListaEstoque(dados)
    })
    .catch((error) => {
      status = error.response?.status
      dados = error.response?.data.erros
      setListaEstoque(dados)
    });
};

export const excluirEstoque = async (payload) => {
  let status =200;
  let dados  = [];
  await url
    .get("/estoque/deletar/"+payload)
    .then((response) => {
        dados = response.data.confirmados[0]
    })
    .catch((error) => {
      status = error.response?.status
      dados = error.response?.data.erros
    });
  
    return{dados,status}
};


export const buscarPorId = async (payload) => {
  let status =200;
  let dados  = [];
  await url
    .get("/estoque/buscarId/"+payload)
    .then((response) => {
        dados = response.data.confirmados[0]
    })
    .catch((error) => {
      status = error.response?.status
      dados = error.response?.data.erros
    });
  
    return{dados,status}
};


export const editarEstoque = async (payload) => {
  let status = 200;
  let dados = [];
  let mensagem =''
  const {
    produtoId,
    marcaId,
    tamanho,
    caracteristica,
    totalPecas,
    valorUnitario,
    estoqueId,
    perdido
  } = payload;
  await url
    .put("/estoque/editar/"+estoqueId, {
      produtoId: produtoId,
      marcaId: marcaId,
      tamanho: tamanho,
      caracteristica: caracteristica,
      totalPecas: totalPecas,
      valorUnitario: valorUnitario,
      usuarioAlteracao:'usuarioTeste',
      perdido:perdido
    })
    .then((response) => {
      console.log(response.data)
      status = response.status;
      mensagem = response.data.confirmados.map((lista) => lista.mensagem);
    })
    .catch((error) => {
      status = error.response?.status;
      dados = error.response?.data.erros;
    });
  return { mensagem, status };
};