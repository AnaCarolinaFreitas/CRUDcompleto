"use client";
import { useState } from "react";
import axios from "axios";

export default function PostPage() {
    const [loading, setLoading] = useState(false);
    const [addComment, setAddComment] = useState([]);
    const [error, setError] = useState(false);
    const [form, setForm] = useState({
        name: "",
        email: "",
        body: "",
    });

    const criarNovoComentario = async (e) => {
        setLoading(true);
        try {
            const response = await axios.post("https://jsonplaceholder.typicode.com/comments", {
                name: form.name.trim(),
                email: form.email.trim(),
                body: form.body.trim(),
            });

            setAddComment([response.data, ...addComment]);
            setForm({name: "", email: "", body: ""});
        } catch (error) {
            setError(true);
            console.error("❌ Erro ao buscar comentários:", error);
        } finally {
            setLoading(false);
        }
    };

    const atualizarForm = (e) => {
        const {name, value} = e.target;
        setForm({...form, [name]: value});
    };

    return (
        <div>
            <h1>Criar Novo Comentário</h1>

            <div>
                <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={atualizarForm}
                    placeholder="Nome"
                    required
                    />
                <br />

                <input 
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={atualizarForm}
                    placeholder="Email"
                    />
                <br />

                <textarea
                    name="body"
                    value={form.body}
                    onChange={atualizarForm}
                    placeholder="Comentário"
                    rows={4}
                    />
                <br />

                <button onClick={criarNovoComentario} disabled={loading}>
                    {loading ? "Criando..." : "Criar"}
                </button>
            </div>

            {error && <p style={{color: "red"}}>❌ Erro ao criar comentário</p>}

            <h2>Comentários Criados ({addComment.length})</h2>
            <ul>
                {addComment.map((comment) => (
                    <li key={comment.id}>
                        <hr />
                        <p>{comment.name}</p>
                        <p>{comment.email}</p>
                        <p>{comment.body}</p>
                    </li>
                ))
                    }
            </ul>
        </div>
    )
}