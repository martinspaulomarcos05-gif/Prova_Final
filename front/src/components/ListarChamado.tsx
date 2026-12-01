import axios from "axios";
import { useEffect, useState } from "react";
import { Chamado } from "../models/Chamado";

function ListarChamado() {
    const [chamados, setChamados] = useState<Chamado[]>([]);

    useEffect(() => {
        listarChamadosAPI();
    }, []);

    async function listarChamadosAPI() {
        try {
            const resposta = await axios.get<Chamado[]>("http://localhost:5058/api/chamado/listar");
            setChamados(resposta.data);
        } catch (error) {
            console.log(error);
        }
    }

    return (
        <div>
            <h1>Listar Chamados</h1>
            <table>
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Descrição</th>
                        <th>Status</th>
                        <th>Criado Em</th>
                    </tr>
                </thead>
                <tbody>
                    {chamados.map((chamado) => (
                        <tr key={chamado.id}>
                            <td>{chamado.id}</td>
                            <td>{chamado.descricao}</td>
                            <td>{chamado.status}</td>
                            <td>{chamado.criadoEm}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default ListarChamado;