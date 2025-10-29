"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
const [email, setEmail] = useState("");
const [senha, setSenha] = useState("");
const router = useRouter();

const handleLogin = (e: any) => {
e.preventDefault();
if (email === process.env.NEXT_PUBLIC_USER && senha === process.env.NEXT_PUBLIC_PASS) {
localStorage.setItem("logado", "true");
router.push("/home");
} else {
alert("Login inválido");
}
};

return (


Login Pokémon TCG


<input
type="text"
placeholder="Usuário"
className="border p-2 rounded"
value={email}
onChange={(e) => setEmail(e.target.value)}
/>
<input
type="password"
placeholder="Senha"
className="border p-2 rounded"
value={senha}
onChange={(e) => setSenha(e.target.value)}
/>

Entrar



);
}