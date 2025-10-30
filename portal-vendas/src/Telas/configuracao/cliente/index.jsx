import { useEffect, useState } from "react";
import {
  cadastrarCliente,
  buscarCliente,
  editarCliente,
  excluirCliente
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
export default function Configuracao() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [documento, setDocumento] = useState("");
  const [listaCliente, setListaCliente] = useState([]);
  const [emailValido, setEmailValido] = useState(true);
  const [documentoValido, setDocumentoValido] = useState(true);
  const [tipoDocumento, setTipoDocumento] = useState("");
  const [clienteId, setClienteId] = useState(null);
  const [editar, setEditar] = useState(false);
  const [busca, setBusca] = useState("");
  const zerarInputs = () => {
    setNome("");
    setEmail("");
    setDocumento("");
    setEmailValido(true);
    setDocumentoValido(true);
    setTipoDocumento("");
    setEditar(false);
    setBusca("");
  };

  const validarEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  const handleEmailChange = (e) => {
    const valor = e.target.value.toLowerCase(); 
    setEmail(valor);
    

    if (valor.length > 0) {
      setEmailValido(validarEmail(valor));
    } else {
      setEmailValido(true); 
    }
  };

 
  const validarCPF = (cpf) => {

    const numeros = cpf.replace(/\D/g, '');
    
    if (numeros.length !== 11) return false;
    
    if (/^(\d)\1{10}$/.test(numeros)) return false;

    let soma = 0;
    for (let i = 0; i < 9; i++) {
      soma += parseInt(numeros[i]) * (10 - i);
    }
    let resto = soma % 11;
    let digito1 = resto < 2 ? 0 : 11 - resto;
    
    if (parseInt(numeros[9]) !== digito1) return false;
    

    soma = 0;
    for (let i = 0; i < 10; i++) {
      soma += parseInt(numeros[i]) * (11 - i);
    }
    resto = soma % 11;
    let digito2 = resto < 2 ? 0 : 11 - resto;
    
    return parseInt(numeros[10]) === digito2;
  };

  const validarCNPJ = (cnpj) => {
 
    const numeros = cnpj.replace(/\D/g, '');
    
    if (numeros.length !== 14) return false;
 
    if (/^(\d)\1{13}$/.test(numeros)) return false;

    let soma = 0;
    let peso = 5;
    for (let i = 0; i < 12; i++) {
      soma += parseInt(numeros[i]) * peso;
      peso = peso === 2 ? 9 : peso - 1;
    }
    let resto = soma % 11;
    let digito1 = resto < 2 ? 0 : 11 - resto;
    
    if (parseInt(numeros[12]) !== digito1) return false;

    soma = 0;
    peso = 6;
    for (let i = 0; i < 13; i++) {
      soma += parseInt(numeros[i]) * peso;
      peso = peso === 2 ? 9 : peso - 1;
    }
    resto = soma % 11;
    let digito2 = resto < 2 ? 0 : 11 - resto;
    
    return parseInt(numeros[13]) === digito2;
  };

  
  const formatarDocumento = (valor) => {
    const numeros = valor.replace(/\D/g, '');
    
    if (numeros.length <= 11) {

      return numeros
        .replace(/(\d{3})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d{1,2})/, '$1-$2');
    } else {
 
      return numeros
        .replace(/(\d{2})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d)/, '$1/$2')
        .replace(/(\d{4})(\d{1,2})/, '$1-$2');
    }
  };

  const handleDocumentoChange = (e) => {
    const valor = e.target.value;
    const valorFormatado = formatarDocumento(valor);
    const numeros = valor.replace(/\D/g, '');
    
    setDocumento(valorFormatado);
    
    if (numeros.length === 0) {
      setDocumentoValido(true);
      setTipoDocumento("");
    } else if (numeros.length <= 11) {

      setTipoDocumento("CPF");
      if (numeros.length === 11) {
        setDocumentoValido(validarCPF(numeros));
      } else {
        setDocumentoValido(true);
      }
    } else if (numeros.length <= 14) {

      setTipoDocumento("CNPJ");
      if (numeros.length === 14) {
        setDocumentoValido(validarCNPJ(numeros));
      } else {
        setDocumentoValido(true); 
      }
    } else {
      setDocumentoValido(false);
      setTipoDocumento("");
    }
  };

 
  const removerFormatacaoDocumento = (documento) => {
    return documento.replace(/\D/g, '');
  };

  const validacaoFormulario = () => {
  
     if (!nome.trim()) {
      Swal.fire({
        title: "Atenção!",
        text: "Por favor, preencha o nome do cliente.",
        icon: "warning",
      });
      return false;
    }

    if (!email.trim()) {
      Swal.fire({
        title: "Atenção!",
        text: "Por favor, preencha o email do cliente.",
        icon: "warning",
      });
      return false;
    }

    if (!emailValido) {
      Swal.fire({
        title: "Atenção!",
        text: "Por favor, insira um email válido.",
        icon: "warning",
      });
      return  false;
    }

    if (!documento.trim()) {
      Swal.fire({
        title: "Atenção!",
        text: "Por favor, preencha o documento do cliente.",
        icon: "warning",
      });
      return false;
    }

    if (!documentoValido) {
      Swal.fire({
        title: "Atenção!",
        text: `Por favor, insira um ${tipoDocumento || "documento"} válido.`,
        icon: "warning",
      });
      return false;
    }
  }
  const cadastrar = async () => {
 
    if (!validacaoFormulario()) {
      return;
    }
    const { mensagem, status } = await cadastrarCliente({
      name: nome,
      email: email,
      document: removerFormatacaoDocumento(documento),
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
        const { mensagem, status } = await excluirCliente(id);
  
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
  const buscarDados = async () => {
    await buscarCliente(setListaCliente);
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

  // Função para filtrar clientes por busca
  const clientesFiltrados = listaCliente?.filter((cliente) => {
    if (!busca) return true;
    
    const termoBusca = busca.toLowerCase();
    return (
      cliente.name?.toLowerCase().includes(termoBusca) ||
      cliente.document?.toLowerCase().includes(termoBusca) ||
      cliente.email?.toLowerCase().includes(termoBusca) ||
      cliente.id?.toString().includes(termoBusca)
    );
  }) || [];
    const editarDados = async (row) => {
      setNome(row.name);
      setEmail(row.email);
      setDocumento(row.document);
      setEmailValido(true);
      setDocumentoValido(true);
      setTipoDocumento(row.tipoDocumento);
      setClienteId(row.id);
      setEditar(true);
    }
    const enviarEdicao = async () => {
        const { mensagem, status } = await editarCliente(clienteId, {
          name: nome,
          email: email,
          document: removerFormatacaoDocumento(documento),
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

  return (
    <>
    <Breadcrumbs aria-label="breadcrumb">
        <Link underline="hover" color="inherit" href="/">
          Home
        </Link>
        <Typography color="text.primary">Lançamento de clientes</Typography>
      </Breadcrumbs>
      <div className="card shadow">
        <div className="card-body">
          <div className="container">
            <div className="row">
              <div className="col">
                <label for="exampleInputEmail1">Nome</label>
                <input
                  type="text"
                  className="form-control"
                  id="exampleInputEmail1"
                  aria-describedby="emailHelp"
                  placeholder="Ex: João da Silva"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                ></input>
              </div>
               <div className="col">
                <label for="exampleInputEmail1">Email</label>
                <input
                  type="email"
                  className={`form-control ${!emailValido ? 'is-invalid' : email.length > 0 && emailValido ? 'is-valid' : ''}`}
                  id="exampleInputEmail1"
                  aria-describedby="emailHelp"
                  placeholder="Ex: teste@gmail.com"
                  value={email}
                  onChange={handleEmailChange}
                />
                {!emailValido && (
                  <div className="invalid-feedback">
                    Por favor, insira um email válido.
                  </div>
                )}
                {email.length > 0 && emailValido && (
                  <div className="valid-feedback">
                    Email válido!
                  </div>
                )}
              </div>
                <div className="col">
                <label for="exampleInputEmail1">Documento (CPF/CNPJ)</label>
                <input
                  type="text"
                  className={`form-control ${!documentoValido ? 'is-invalid' : documento.length > 0 && documentoValido ? 'is-valid' : ''}`}
                  id="exampleInputEmail1"
                  aria-describedby="emailHelp"
                  placeholder="Ex: 123.456.789-00 ou 12.345.678/0001-90"
                  value={documento}
                  onChange={handleDocumentoChange}
                  maxLength="18"
                />
                {!documentoValido && (
                  <div className="invalid-feedback">
                    {tipoDocumento ? `${tipoDocumento} inválido.` : "Documento inválido."}
                  </div>
                )}
                {documento.length > 0 && documentoValido && tipoDocumento && (
                  <div className="valid-feedback">
                    {tipoDocumento} válido!
                  </div>
                )}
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
                <label htmlFor="busca">Buscar cliente:</label>
                <input
                  type="text"
                  className="form-control"
                  id="busca"
                  placeholder="Digite o nome, email, documento ou código do cliente..."
                  value={busca}
                  onChange={(e) => {
                    setBusca(e.target.value);
                    setPage(0); // Reset para primeira página ao buscar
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
                        <TableCell align="center">Nome</TableCell>
                        <TableCell align="center">Email</TableCell>
                        <TableCell align="center">Documento</TableCell>
                        <TableCell align="center">Ação</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {clientesFiltrados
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
                                <span>{row.email}</span>
                              </TableCell>
                              <TableCell align="center">
                                <span>{row.document}</span>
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
                  count={clientesFiltrados?.length || 0}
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
