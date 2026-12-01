import { useState } from "react";
import { Chamado } from "../models/Chamado";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function CadastrarChamado() {
    const [descricao, setDescricao] = useState("");
    const navigate = useNavigate();

    function submeterChamado(e: any) {
        e.preventDefault();
        enviarChamadoAPI();
    }

    async function enviarChamadoAPI() {
        const chamado: Chamado = {
            descricao,
            status: "Aberto"
        };

        try {
            const resposta = await axios.post("http://localhost:5058/api/chamado/cadastrar", chamado);
            navigate("/");
            console.log(resposta.data);
        } catch (error) {
            console.log(error);
        }
    }

    return (
        <div>
            <form onSubmit={submeterChamado}>
                <h1>Cadastrar Chamado</h1>
                <div>
                    <label>Descrição</label>
                    <input type="text" value={descricao} onChange={(e) => setDescricao(e.target.value)} required />
                </div>
                <button type="submit">Cadastrar</button>
            </form>
        </div>
    );
}

export default CadastrarChamado;