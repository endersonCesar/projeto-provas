import { useEffect, useState } from "react";
import {
  cadastrarProduto,
  buscarProduto,
  excluirProduto,
  editarProduto
} from "../../../requisicoes/configuracoes";
import Swal from "sweetalert2";
import Breadcrumbs from "@mui/material/Breadcrumbs";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TablePagination from "@mui/material/TablePagination";
import TableRow from "@mui/material/TableRow";
import "./styles.css";
import Link from "@mui/material/Link";
import Typography from "@mui/material/Typography";
export default function Produto() {
  const [produto, setProduto] = useState("");
  const [sku, setSku] = useState("");
  const [preco, setPreco] = useState("");
  const [quantidade, setQuantidade] = useState(0);
  const [listaProduto, setListaProduto] = useState([]);
  const [editar, setEditar] = useState(false);
  const [produtoId, setProdutoId] = useState(null);
  const [busca, setBusca] = useState("");
  const formatarPreco = (valor) => {

    const numeros = valor.replace(/\D/g, "");
   
    if (!numeros) return "";
    const numero = parseInt(numeros) / 100;
   
    return numero.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });
  };

  const converterPrecoParaNumero = (precoFormatado) => {
    if (!precoFormatado) return 0;
   
    const numero = precoFormatado
      .replace(/R\$\s?/g, "")
      .replace(/\./g, "")
      .replace(",", ".");
    
    return parseFloat(numero) || 0;
  };

  const handlePrecoChange = (e) => {
    const valorFormatado = formatarPreco(e.target.value);
    setPreco(valorFormatado);
  };
  const zerarInputs = () => {
    setProduto("");
    setSku("");
    setPreco("");
    setQuantidade("");
    setEditar(false);
    setProdutoId(null);
  }
  const cadastrar = async () => {
    const { mensagem, status } = await cadastrarProduto({
      name: produto,
      sku: sku,
      price: converterPrecoParaNumero(preco),
      stockQty: Number(quantidade),
      isActive: true,
    });
    if (status === 200) {
      Swal.fire({
        title: "Sucesso!",
        text: mensagem,
        icon: "success",
      });
      await buscarDados();
      zerarInputs();
      return;
    }
      Swal.fire({
        title: "Atenção!",
        text: mensagem,
        icon: "warning",
      });
      await buscarDados();
      zerarInputs();
  };

  const excluirDados = async (id) => {
 
    const result = await Swal.fire({
      title: "Tem certeza?",
      text: "Você não poderá reverter esta ação!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Sim, excluir!",
      cancelButtonText: "Cancelar"
    });


    if (result.isConfirmed) {
      const { mensagem, status } = await excluirProduto(id);

      if (status === 200) {
        await buscarDados();
        Swal.fire({
          title: "Excluído!",
          text: "Item excluído com sucesso",
          icon: "success",
        });
        return;
      }
        Swal.fire({
          title: "Erro!",
          text: mensagem || "Houve um erro para exclusão",
          icon: "error",
        });
    }
  };
  
  const editarDados = async (row) => {
    setProduto(row.name);
    setSku(row.sku);
    setPreco(formatarPreco(row.price.toString()));
    setQuantidade(row.stock_qty.toString());
    setProdutoId(row.id);
    setEditar(true);

  }

  const enviarEdicao = async () => {
    const { mensagem, status } = await editarProduto(produtoId, {
      name: produto,
      sku: sku,
      price: converterPrecoParaNumero(preco),
      stockQty: Number(quantidade),
      isActive: true,
    });
    if (status === 200) {
      Swal.fire({
        title: "Sucesso!",
        text: mensagem,
        icon: "success",
      });
      await buscarDados();
      zerarInputs();
      return;
    }
      Swal.fire({
        title: "Atenção!",
        text: mensagem,
        icon: "warning",
      });
      await buscarDados();
      zerarInputs();
  };
  const buscarDados = async () => {
    const {status,mensagem}= await buscarProduto(setListaProduto);
    if (status === 500) {
     Swal.fire({
        title: "Atenção!",
        text: mensagem,
        icon: "warning",
      });
      return;
    }
     
  };
  useEffect(() => {
    buscarDados();
  }, []);

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  // Função para filtrar produtos por busca
  const produtosFiltrados = listaProduto?.filter((produto) => {
    if (!busca) return true;
    
    const termoBusca = busca.toLowerCase();
    return (
      produto.name?.toLowerCase().includes(termoBusca) ||
      produto.sku?.toLowerCase().includes(termoBusca) ||
      produto.id?.toString().includes(termoBusca)
    );
  }) || [];

  return (
    <>
      <Breadcrumbs aria-label="breadcrumb">
        <Link underline="hover" color="inherit" href="/">
          Home
        </Link>

        <Typography color="text.primary">Lançamento da produto</Typography>
      </Breadcrumbs>
      <div className="card shadow">
        <div className="card-body">
          <div className="container">
            <div className="row">
              <div className="col">
                <label for="exampleInputEmail1">Produto</label>
                <input
                  type="text"
                  className="form-control"
                  id="exampleInputEmail1"
                  aria-describedby="emailHelp"
                  placeholder="Ex: Boné"
                  value={produto}
                  onChange={(e) => setProduto(e.target.value)}
                ></input>
              </div>
              <div className="col">
                <label for="exampleInputEmail1">Sku</label>
                <input
                  type="text"
                  className="form-control"
                  id="exampleInputEmail1"
                  aria-describedby="emailHelp"
                  placeholder="Ex: PROD-001 ou 1221122"
                  value={sku}
                  onChange={(e) => setSku(e.target.value)}
                ></input>
              </div>
              <div className="col">
                <label for="exampleInputEmail1">Preço</label>
                <input
                  type="text"
                  className="form-control"
                  id="exampleInputEmail1"
                  aria-describedby="emailHelp"
                  placeholder="Ex: R$ 10,65"
                  value={preco}
                  onChange={handlePrecoChange}
                ></input>
              </div>



              <div className="col">
                <label for="exampleInputEmail1">Quantidade</label>
                <input
                  type="number"
                  className="form-control"
                  id="exampleInputEmail1"
                  aria-describedby="emailHelp"
                  placeholder="Ex: 10"
                  value={quantidade}
                  onChange={(e) => setQuantidade(e.target.value)}
                ></input>
              </div>

            </div>
            <div className="row">
              <div
                className="col"
                style={{ textAlign: "center", padding: "10px" }}
              >
                {
                  editar ? (
                    <>
                      <button
                        type="button"
                        className="btn btn-primary"
                        onClick={() => enviarEdicao()}
                        style={{ marginRight: "8px" }}
                      >
                        Salvar Edição
                      </button>
                      <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={() => zerarInputs()}
                      >
                        Cancelar
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      className="btn btn-success"
                      onClick={() => cadastrar()}
                    >
                      Cadastrar
                    </button>
                  )
                }
              </div>
            </div>
          </div>

        </div>
      </div>
      <div className="card shadow" style={{ marginTop: "10px" }}>
        <div className="card-body">
          <div className="container">
            <div className="row" style={{ marginBottom: "15px" }}>
              <div className="col-md-6">
                <label htmlFor="busca">Buscar produto:</label>
                <input
                  type="text"
                  className="form-control"
                  id="busca"
                  placeholder="Digite o nome, SKU ou código do produto..."
                  value={busca}
                  onChange={(e) => {
                    setBusca(e.target.value);
                    setPage(0);
                  }}
                />
              </div>
            </div>
            <div className="row" style={{ textAlign: "center" }}>
              <div className="col">
                <TableContainer sx={{ maxHeight: 500 }}>
                  <Table sx={{ minWidth: 400 }} aria-label="simple table">
                    <TableHead className="cabecalho">
                      <TableRow>
                        <TableCell align="center">Código</TableCell>
                        <TableCell align="center">Produto</TableCell>
                        <TableCell align="center">SKU</TableCell>
                        <TableCell align="center">Preço</TableCell>
                        <TableCell align="center">Quantidade</TableCell>
                        <TableCell align="center">Ação</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {produtosFiltrados
                        ?.slice(
                          page * rowsPerPage,
                          page * rowsPerPage + rowsPerPage
                        )
                        .map((row) => {
                          return (
                            <TableRow
                              key={row.name}
                              sx={{
                                "&:last-child td, &:last-child th": {
                                  border: 0,
                                },
                              }}
                            >
                               <TableCell align="center">
                                <span>{row.id}</span>
                              </TableCell>
                              <TableCell align="center">
                                <span>{row.name}</span>
                              </TableCell>
                              <TableCell align="center">
                                <span>{row.sku}</span>
                              </TableCell>
                              <TableCell align="center">
                                <span>{row.price}</span>
                              </TableCell>
                              <TableCell align="center">
                                <span>{row.stock_qty}</span>
                              </TableCell>
                              <TableCell align="center">
                                <button
                                  type="button"
                                  className="btn btn-primary"
                                  onClick={(e) => editarDados (row)}
                                  style={{ marginRight: "8px" }}
                                >
                                  Editar
                                </button>
                                <button
                                  type="button"
                                  className="btn btn-danger"
                                  onClick={(e) => excluirDados(row.id)}
                                >
                                  Excluir
                                </button>
                              </TableCell>
                              
                            </TableRow>
                          );
                        })}
                    </TableBody>
                  </Table>
                </TableContainer>
                <TablePagination
                  rowsPerPageOptions={[10, 25, 100]}
                  component="div"
                  count={produtosFiltrados?.length || 0}
                  rowsPerPage={rowsPerPage}
                  page={page}
                  onPageChange={handleChangePage}
                  onRowsPerPageChange={handleChangeRowsPerPage}
                  labelRowsPerPage="Linhas por página:"
                  labelDisplayedRows={({ from, to, count }) => 
                    `${from}-${to} de ${count !== -1 ? count : `mais de ${to}`}`
                  }
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
