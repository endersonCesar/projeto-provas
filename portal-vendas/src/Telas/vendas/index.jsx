import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import Breadcrumbs from "@mui/material/Breadcrumbs";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";

import TableRow from "@mui/material/TableRow";
import Link from "@mui/material/Link";
import Typography from "@mui/material/Typography";
import { buscarProduto, buscarCliente } from "../../requisicoes/configuracoes";
import { criarOrder } from "../../requisicoes/vendas";
import { v4 as uuidv4 } from 'uuid';
export default function CriarPedido() {
  const [listaProduto, setListaProduto] = useState([]);
  const [listaCliente, setListaCliente] = useState([]);
  const [customerId, setCustomerId] = useState("");
  const [status, setStatus] = useState("pending");
  const [items, setItems] = useState([]);
  const [produtoSelecionado, setProdutoSelecionado] = useState("");
  const [quantidadeSelecionada, setQuantidadeSelecionada] = useState(1);
  const buscarDados = async () => {
    await buscarProduto(setListaProduto);
    await buscarCliente(setListaCliente);
  };

  useEffect(() => {
    buscarDados();
  }, []);
  const adicionarItem = () => {
    if (!produtoSelecionado || quantidadeSelecionada <= 0) {
      Swal.fire({
        title: "Atenção!",
        text: "Selecione um produto e quantidade válida.",
        icon: "warning",
      });
      return;
    }

 
    const itemExistente = items.find(item => item.productId === produtoSelecionado);
    
    if (itemExistente) {
 
      setItems(items.map(item => 
        item.productId === produtoSelecionado 
          ? { ...item, quantity: item.quantity + parseInt(quantidadeSelecionada) }
          : item
      ));
    } else {
   
      setItems([...items, {
        productId: produtoSelecionado,
        quantity: parseInt(quantidadeSelecionada)
      }]);
    }


    setProdutoSelecionado("");
    setQuantidadeSelecionada(1);
  };


  const removerItem = (productId) => {
    setItems(items.filter(item => item.productId !== productId));
  };


  const criarPedido = async () => {
    if (!customerId) {
      Swal.fire({
        title: "Atenção!",
        text: "Selecione um cliente.",
        icon: "warning",
      });
      return;
    }

    if (items.length === 0) {
      Swal.fire({
        title: "Atenção!",
        text: "Adicione pelo menos um item ao pedido.",
        icon: "warning",
      });
      return;
    }

    const payload = {
      customerId: customerId,
      status: status,
      items: items
    };

    const idempotencyKey = uuidv4();

    try {
      const { mensagem, status: responseStatus, dados } = await criarOrder(payload, idempotencyKey);
      
      if (responseStatus === 200 || responseStatus === 201) {
        Swal.fire({
          title: "Sucesso!",
          text: mensagem,
          icon: "success",
        });

        setCustomerId("");
        setStatus("pending");
        setItems([]);
        
        console.log("Pedido criado:", dados);
      } else {
        Swal.fire({
          title: "Erro!",
          text: mensagem,
          icon: "error",
        });
      }
      
    } catch (error) {
      console.error("Erro ao criar pedido:", error);
      Swal.fire({
        title: "Erro!",
        text: "Erro ao criar pedido. Tente novamente.",
        icon: "error",
      });
    }
  };
  const getNomeProduto = (productId) => {
    const produto = listaProduto.find(p => p.id.toString() === productId);
    return produto ? produto.name : "Produto não encontrado";
  };


  const getNomeCliente = (clienteId) => {
    const cliente = listaCliente.find(c => c.id.toString() === clienteId);
    return cliente ? cliente.name : "Cliente não encontrado";
  };

  return (
    <>
      <Breadcrumbs aria-label="breadcrumb">
        <Link underline="hover" color="inherit" href="/">
          Home
        </Link>
        <Typography color="text.primary">Criar Pedido</Typography>
      </Breadcrumbs>

      <div className="card shadow">
        <div className="card-body">
          <h5 className="card-title">Informações do Pedido</h5>
          <div className="container">
            <div className="row">
              <div className="col-md-6">
                <label htmlFor="cliente">Cliente</label>
                <select
                  value={customerId}
                  className="form-select"
                  id="cliente"
                  onChange={(e) => setCustomerId(e.target.value)}
                >
                  <option value="">Selecione um cliente</option>
                  {listaCliente?.map((cliente) => (
                    <option key={cliente.id} value={cliente.id}>
                      {cliente.name} - {cliente.email}
                    </option>
                  ))}
                </select>
              </div>
              <div className="col-md-6">
                <label htmlFor="status">Status</label>
                <select
                  value={status}
                  className="form-select"
                  id="status"
                  onChange={(e) => setStatus(e.target.value)}
                >
                  <option value="pending">Pendente</option>
                  <option value="confirmed">Confirmado</option>
                  <option value="shipped">Enviado</option>
                  <option value="delivered">Entregue</option>
                  <option value="cancelled">Cancelado</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="card shadow" style={{ marginTop: "10px" }}>
        <div className="card-body">
          <h5 className="card-title">Adicionar Itens ao Pedido</h5>
          <div className="container">
            <div className="row">
              <div className="col-md-6">
                <label htmlFor="produto">Produto</label>
                <select
                  value={produtoSelecionado}
                  className="form-select"
                  id="produto"
                  onChange={(e) => setProdutoSelecionado(e.target.value)}
                >
                  <option value="">Selecione um produto</option>
                  {listaProduto?.map((produto) => (
                    <option key={produto.id} value={produto.id}>
                      {produto.name} - {produto.sku}
                    </option>
                  ))}
                </select>
              </div>
              <div className="col-md-4">
                <label htmlFor="quantidade">Quantidade</label>
                <input
                  type="number"
                  className="form-control"
                  id="quantidade"
                  min="1"
                  value={quantidadeSelecionada}
                  onChange={(e) => setQuantidadeSelecionada(e.target.value)}
                />
              </div>
              <div className="col-md-2 d-flex align-items-end">
                <button
                  type="button"
                  className="btn btn-primary w-100"
                  onClick={adicionarItem}
                >
                  Adicionar
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {items.length > 0 && (
        <div className="card shadow" style={{ marginTop: "10px" }}>
          <div className="card-body">
            <h5 className="card-title">Itens do Pedido</h5>
            <div className="container">
              <div className="row">
                <div className="col">
                  <TableContainer sx={{ maxHeight: 400 }}>
                    <Table sx={{ minWidth: 400 }} aria-label="itens do pedido">
                      <TableHead className="cabecalho">
                        <TableRow>
                          <TableCell align="center">Produto</TableCell>
                          <TableCell align="center">Quantidade</TableCell>
                          <TableCell align="center">Ação</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {items.map((item, index) => (
                          <TableRow key={index}>
                            <TableCell align="center">
                              <span>{getNomeProduto(item.productId)}</span>
                            </TableCell>
                            <TableCell align="center">
                              <span>{item.quantity}</span>
                            </TableCell>
                            <TableCell align="center">
                              <button
                                type="button"
                                className="btn btn-danger btn-sm"
                                onClick={() => removerItem(item.productId)}
                              >
                                Remover
                              </button>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}


      <div className="card shadow" style={{ marginTop: "10px" }}>
        <div className="card-body">
          <h5 className="card-title">Resumo do Pedido</h5>
          <div className="container">
            <div className="row">
              <div className="col-md-6">
                <p><strong>Cliente:</strong> {customerId ? getNomeCliente(customerId) : "Nenhum cliente selecionado"}</p>
                <p><strong>Status:</strong> {status}</p>
              </div>
              <div className="col-md-6">
                <p><strong>Total de itens:</strong> {items.length}</p>
                <p><strong>Quantidade total:</strong> {items.reduce((total, item) => total + item.quantity, 0)}</p>
              </div>
            </div>
            <div className="row">
              <div className="col text-center" style={{ padding: "10px" }}>
                <button
                  type="button"
                  className="btn btn-success btn-lg"
                  onClick={criarPedido}
                  disabled={!customerId || items.length === 0}
                >
                  Criar Pedido
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
