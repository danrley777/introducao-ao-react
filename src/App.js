import React, { useState } from 'react';
import './App.css';

function App() {
  const [altura, setAltura] = useState('');
  const [peso, setPeso] = useState('');
  const [imc, setImc] = useState(null);
  const [classificacao, setClassificacao] = useState('');

  const calcularIMC = () => {
    if (altura && peso) {
      const alturaMetros = parseFloat(altura) / 100;
      const pesoKg = parseFloat(peso);
      const imcCalculado = (pesoKg / (alturaMetros * alturaMetros)).toFixed(2);
      setImc(imcCalculado);

      let classificacaoCalculada = '';
      if (imcCalculado < 18.5) {
        classificacaoCalculada = 'Abaixo do peso';
      } else if (imcCalculado >= 18.5 && imcCalculado < 24.9) {
        classificacaoCalculada = 'Peso normal';
      } else if (imcCalculado >= 25 && imcCalculado < 29.9) {
        classificacaoCalculada = 'Sobrepeso';
      } else if (imcCalculado >= 30 && imcCalculado < 34.9) {
        classificacaoCalculada = 'Obesidade grau 1';
      } else if (imcCalculado >= 35 && imcCalculado < 39.9) {
        classificacaoCalculada = 'Obesidade grau 2';
      } else {
        classificacaoCalculada = 'Obesidade grau 3';
      }
      setClassificacao(classificacaoCalculada);
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Calculadora de IMC</h1>
        <div>
          <label>
            Altura (cm):
            <input
              type="number"
              value={altura}
              onChange={(e) => setAltura(e.target.value)}
            />
          </label>
        </div>
        <div>
          <label>
            Peso (kg):
            <input
              type="number"
              value={peso}
              onChange={(e) => setPeso(e.target.value)}
            />
          </label>
        </div>
        <button onClick={calcularIMC}>Calcular IMC</button>
        {imc && (
          <div>
            <p>Seu IMC é: {imc}</p>
            <p>Classificação: {classificacao}</p>
          </div>
        )}
      </header>
    </div>
  );
}

export default App;
