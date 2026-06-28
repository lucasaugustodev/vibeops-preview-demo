import React from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

function App() {
  return (
    <main className="page">
      <section className="hero">
        <div className="copy">
          <p className="eyebrow">Preview gerado pelo VibeOps</p>
          <h1>Branch nova, workspace novo, preview isolado.</h1>
          <p className="lead">
            Esta alteracao veio de uma branch de trabalho para validar o fluxo real do
            VibeOps: editar, testar no link novo e depois abrir PR.
          </p>
          <div className="actions">
            <a href="#flow">Ver fluxo</a>
            <a className="secondary" href="#database">Banco de dados</a>
          </div>
        </div>
        <div className="terminal" aria-label="Pipeline status">
          <div className="terminalTop">
            <span></span>
            <span></span>
            <span></span>
          </div>
          <pre>{`vibeops pipeline
clone       ok
install     ok
build       ok
preview     online`}</pre>
        </div>
      </section>

      <section id="flow" className="grid">
        <article>
          <strong>1</strong>
          <h2>Repo conectado</h2>
          <p>O GitHub App envia o push para o control plane do VibeOps.</p>
        </article>
        <article>
          <strong>2</strong>
          <h2>Workspace criado</h2>
          <p>O runner cria um container isolado para build, testes e preview.</p>
        </article>
        <article>
          <strong>3</strong>
          <h2>Preview publico</h2>
          <p>O usuario recebe uma URL limpa sem ver IP, porta ou Docker.</p>
        </article>
      </section>

      <section id="database" className="database">
        <div>
          <p className="eyebrow">Como lidar com DB</p>
          <h2>Dados reais, risco controlado.</h2>
        </div>
        <p>
          A direcao correta e criar uma base descartavel por workspace. Quando o cliente
          precisar de dados reais, o VibeOps restaura um snapshot sanitizado, troca secrets
          por credenciais temporarias e nunca aponta o preview para producao.
        </p>
      </section>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
