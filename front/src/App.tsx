import React from 'react';
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import ListarChamado from './components/ListarChamado';
import CadastrarChamado from './components/CadastrarChamado';
import AlterarChamado from './components/AlterarChamado';
import Listarresolvido from './components/Listarresolvido';
import Listarnaoresolvido from './components/Listarnaoresolvido';

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <nav>
          <ul>
            <li>
              <Link to="/chamado/listar">Listar Chamados</Link>
            </li>
            <li>
              <Link to="/chamado/cadastrar">Cadastrar Chamado</Link>
            </li>
            <li>
              <Link to="/chamado/alterar">Alterar Chamado</Link>
            </li>
            <li>
              <Link to="/chamado/resolvidos">Chamados Resolvidos</Link>
            </li>
            <li>
              <Link to="/chamado/naoresolvidos">Chamados Não Resolvidos</Link>
            </li>
          </ul>
        </nav>
        <Routes>
          <Route path="/" element={<ListarChamado />} />
          <Route path="/chamado/listar" element={<ListarChamado />} />
          <Route path="/chamado/cadastrar" element={<CadastrarChamado />} />
          <Route path="/chamado/alterar" element={<AlterarChamado />} />
          <Route path="/chamado/resolvidos" element={<Listarresolvido />} />
          <Route path="/chamado/naoresolvidos" element={<Listarnaoresolvido />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;