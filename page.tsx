"use client";

import { useState } from "react";

export default function BarbershopPremium() {
  const [aba, setAba] = useState<"home" | "agendamento" | "planos">("home");

  const [nome, setNome] = useState("");
  const [data, setData] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Agendamento confirmado para ${nome} em ${data}`);
    setNome("");
    setData("");
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white">

      {/* NAVBAR */}
      <nav className="flex justify-between items-center px-8 py-5 bg-black/70 backdrop-blur border-b border-zinc-800">
        <h1 className="text-2xl font-bold text-yellow-500">
          Elite Barber
        </h1>

        <div className="flex gap-6 text-sm">
          <button onClick={() => setAba("home")} className="hover:text-yellow-500 transition">Home</button>
          <button onClick={() => setAba("agendamento")} className="hover:text-yellow-500 transition">Agendar</button>
          <button onClick={() => setAba("planos")} className="hover:text-yellow-500 transition">Planos</button>
        </div>
      </nav>

      {/* HOME */}
      {aba === "home" && (
        <>
          {/* HERO */}
          <section className="flex flex-col items-center justify-center text-center px-6 py-24 bg-gradient-to-b from-black to-zinc-900">
            <h2 className="text-5xl font-extrabold mb-6 leading-tight">
              Estilo, Precisão <br />
              <span className="text-yellow-500">e Tradição</span>
            </h2>

            <p className="text-zinc-400 max-w-xl mb-8">
              A melhor experiência em barbearia da cidade.
              Agende online e tenha atendimento exclusivo.
            </p>

            <div className="flex gap-4">
              <button
                onClick={() => setAba("agendamento")}
                className="bg-yellow-500 text-black px-6 py-3 rounded-lg font-bold hover:bg-yellow-400 transition"
              >
                Agendar Agora
              </button>

              <a
                href="https://wa.me/5583999999999"
                target="_blank"
                className="border border-yellow-500 px-6 py-3 rounded-lg hover:bg-yellow-500 hover:text-black transition"
              >
                WhatsApp
              </a>
            </div>
          </section>

          {/* SERVIÇOS */}
          <section className="py-20 px-8">
            <h3 className="text-3xl font-bold text-center mb-12 text-yellow-500">
              Nossos Serviços
            </h3>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-800 hover:border-yellow-500 transition">
                <h4 className="text-xl font-bold mb-3">Corte Masculino</h4>
                <p className="text-zinc-400">Corte moderno ou tradicional com acabamento na régua.</p>
              </div>

              <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-800 hover:border-yellow-500 transition">
                <h4 className="text-xl font-bold mb-3">Barba Completa</h4>
                <p className="text-zinc-400">Modelagem, navalha e hidratação profissional.</p>
              </div>

              <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-800 hover:border-yellow-500 transition">
                <h4 className="text-xl font-bold mb-3">Combo Premium</h4>
                <p className="text-zinc-400">Corte + barba + tratamento especial.</p>
              </div>
            </div>
          </section>
        </>
      )}

      {/* AGENDAMENTO */}
      {aba === "agendamento" && (
        <section className="py-20 flex justify-center">
          <div className="bg-zinc-900 p-10 rounded-2xl border border-zinc-800 w-full max-w-md shadow-lg">
            <h2 className="text-3xl font-bold mb-6 text-yellow-500 text-center">
              Agendar Horário
            </h2>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <input
                type="text"
                placeholder="Seu nome"
                className="p-3 rounded-lg bg-zinc-800 border border-zinc-700 focus:outline-none focus:border-yellow-500"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                required
              />

              <input
                type="datetime-local"
                className="p-3 rounded-lg bg-zinc-800 border border-zinc-700 focus:outline-none focus:border-yellow-500"
                value={data}
                onChange={(e) => setData(e.target.value)}
                required
              />

              <button
                type="submit"
                className="bg-yellow-500 text-black font-bold py-3 rounded-lg hover:bg-yellow-400 transition"
              >
                Confirmar Agendamento
              </button>
            </form>
          </div>
        </section>
      )}

      {/* PLANOS */}
      {aba === "planos" && (
        <section className="py-20 px-8">
          <h2 className="text-3xl font-bold text-center mb-12 text-yellow-500">
            Planos Exclusivos
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-zinc-900 p-8 rounded-2xl border border-zinc-800 text-center">
              <h3 className="text-xl font-bold mb-4">Básico</h3>
              <p className="text-zinc-400 mb-6">4 cortes por mês</p>
              <span className="text-3xl font-bold text-yellow-500">R$ 79,90</span>
            </div>

            <div className="bg-yellow-500 text-black p-8 rounded-2xl text-center scale-105 shadow-2xl">
              <h3 className="text-xl font-bold mb-4">Premium</h3>
              <p className="mb-6">8 cortes + barba</p>
              <span className="text-3xl font-bold">R$ 149,90</span>
            </div>

            <div className="bg-zinc-900 p-8 rounded-2xl border border-zinc-800 text-center">
              <h3 className="text-xl font-bold mb-4">VIP</h3>
              <p className="text-zinc-400 mb-6">Ilimitado + benefícios</p>
              <span className="text-3xl font-bold text-yellow-500">R$ 249,90</span>
            </div>
          </div>
        </section>
      )}

      {/* FOOTER */}
      <footer className="border-t border-zinc-800 py-6 text-center text-zinc-500 text-sm">
        © 2026 Elite Barber - Todos os direitos reservados
      </footer>
    </div>
  );
}