// src/App.js
import './App.css';

function App() {
  // ===== ЗАДАНИЕ 2: Данные с фондовой биржи =====
  const stocks = [
    { stock_name: "EFX", company_name: "Equifax Inc", price: 163.55, currency: "USD", change: "+9.03" },
    { stock_name: "IRM", company_name: "Iron Mountain Inc", price: 33.21, currency: "USD", change: "+1.42" },
    { stock_name: "NTAP", company_name: "NetApp Inc", price: 54.81, currency: "USD", change: "-6.01" },
    { stock_name: "CTL", company_name: "Centurylink Inc", price: 13.79, currency: "USD", change: "-1.37" }
  ];

  // ===== ЗАДАНИЕ 3: Шахматная доска =====
  function ChessBoard() {
    const letters = ["a", "b", "c", "d", "e", "f", "g", "h"];
    const numbers = [8, 7, 6, 5, 4, 3, 2, 1];
    let board = [];

    for (let row = 0; row < 10; row++) {
      for (let col = 0; col < 10; col++) {
        if (row === 0 && col > 0 && col < 9) {
          board.push(<div key={`${row}-${col}`} className="cell label">{letters[col-1]}</div>);
        }
        else if (row === 9 && col > 0 && col < 9) {
          board.push(<div key={`${row}-${col}`} className="cell label">{letters[col-1]}</div>);
        }
        else if (col === 0 && row > 0 && row < 9) {
          board.push(<div key={`${row}-${col}`} className="cell label">{numbers[row-1]}</div>);
        }
        else if (col === 9 && row > 0 && row < 9) {
          board.push(<div key={`${row}-${col}`} className="cell label">{numbers[row-1]}</div>);
        }
        else if ((row === 0 || row === 9) && (col === 0 || col === 9)) {
          board.push(<div key={`${row}-${col}`} className="cell"></div>);
        }
        else {
          const isBlack = (row + col) % 2 === 0;
          board.push(
            <div key={`${row}-${col}`} className={`cell ${isBlack ? "black" : "white"}`}></div>
          );
        }
      }
    }

    return <div className="board">{board}</div>;
  }

  return (
    <div className="App">
      <h1>Лабораторная работа №1</h1>
      
      {/* ===== ЗАДАНИЕ 1: Дата ===== */}
      <section>
        <h2>Задание 1 (Дата)</h2>
        <h3>{new Date().toLocaleDateString()}</h3>
      </section>

      {/* ===== ЗАДАНИЕ 2: Таблица с акциями ===== */}
      <section>
        <h2>Задание 2 (Таблица)</h2>
        <table>
          <thead>
            <tr>
              <th>Stock</th>
              <th>Company</th>
              <th>Price</th>
              <th>Change</th>
            </tr>
          </thead>
          <tbody>
            {stocks.map((item, index) => {
              const color = item.change.startsWith("+") ? "green" : "red";
              return (
                <tr key={index}>
                  <td>{item.stock_name}</td>
                  <td>{item.company_name}</td>
                  <td>{item.price} {item.currency}</td>
                  <td style={{ color }}>{item.change}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>

      {/* ===== ЗАДАНИЕ 3: Шахматная доска ===== */}
      <section>
        <h2>Задание 3 (Шахматная доска)</h2>
        <ChessBoard />
      </section>
    </div>
  );
}

export default App;