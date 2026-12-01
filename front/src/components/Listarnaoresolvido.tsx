import axios from "axios";
import { useEffect, useState } from "react";
import { Chamado } from "../models/Chamado";

function Listarnaoresolvido() {
    const [chamados, setChamados] = useState<Chamado[]>([]);

    useEffect(() => {
        listarNaoResolvidosAPI();
    }, []);

    async function listarNaoResolvidosAPI() {
        try {
            const resposta = await axios.get<Chamado[]>("http://localhost:5058/api/chamado/naoresolvidos");
            setChamados(resposta.data);
        } catch (error) {
            console.log(error);
        }
    }

    return (
        <div>
            <h1>Chamados Não Resolvidos</h1>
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

export default Listarnaoresolvido;  