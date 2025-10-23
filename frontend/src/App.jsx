import React, { useState } from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";


ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

function App() {
  const [player1, setPlayer1] = useState("");
  const [player2, setPlayer2] = useState("");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleCompare = async (e) => {
    e.preventDefault();
    if (!player1 || !player2) return;
    setLoading(true);

    try {
      const res = await fetch(`http://localhost:4000/api/compare?player1=${player1}&player2=${player2}`);
      
      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || "Error del servidor");
      }
      
      const json = await res.json();
      console.log("Datos recibidos:", json);
      
      setData(json);
    } catch (error) {
      console.error("Error:", error);
      alert("Error: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  const renderChart = () => {
    if (!data?.player1?.stats || !data?.player2?.stats) {
      return <p>No se encontraron estadísticas para estos jugadores.</p>;
    }

    const labels = ["PTS", "REB", "AST", "STL", "BLK"];
    const stats1 = [
      data.player1.stats.pts,
      data.player1.stats.reb,
      data.player1.stats.ast,
      data.player1.stats.stl,
      data.player1.stats.blk,
    ];
    const stats2 = [
      data.player2.stats.pts,
      data.player2.stats.reb,
      data.player2.stats.ast,
      data.player2.stats.stl,
      data.player2.stats.blk,
    ];

    const chartData = {
      labels,
      datasets: [
        { 
          label: data.player1.name, 
          data: stats1, 
          backgroundColor: "rgba(75, 192, 192, 0.6)",
          borderColor: "rgba(75, 192, 192, 1)",
          borderWidth: 1
        },
        { 
          label: data.player2.name, 
          data: stats2, 
          backgroundColor: "rgba(255, 99, 132, 0.6)",
          borderColor: "rgba(255, 99, 132, 1)", 
          borderWidth: 1
        },
      ],
    };

    const options = {
      responsive: true,
      plugins: {
        legend: {
          position: 'top',
          labels: {
            color: 'white'
          }
        },
        title: {
          display: true,
          text: 'Comparación de Estadísticas',
          color: 'white',
          font: {
            size: 16
          }
        },
      },
      scales: {
        x: {
          ticks: {
            color: 'white'
          },
          grid: {
            color: 'rgba(255, 255, 255, 0.1)'
          }
        },
        y: {
          ticks: {
            color: 'white'
          },
          grid: {
            color: 'rgba(255, 255, 255, 0.1)'
          }
        },
      },
    };

    return (
      <div className="chart-container">
        <Bar data={chartData} options={options} />
      </div>
    );
  };

  return (
    <div className="app">
      <h1>🏀 NBA Player Comparison</h1>

      <form onSubmit={handleCompare}>
        <input
          type="text"
          placeholder="Player 1 (e.g. LeBron James)"
          value={player1}
          onChange={(e) => setPlayer1(e.target.value)}
        />
        <input
          type="text"
          placeholder="Player 2 (e.g. Stephen Curry)"
          value={player2}
          onChange={(e) => setPlayer2(e.target.value)}
        />
        <button type="submit" disabled={loading}>
          {loading ? "Comparing..." : "Compare"}
        </button>
      </form>

      
      {data?.player1 && data?.player2 && (
        <div className="player-info">
          <div>
            <h3>{data.player1.name}</h3>
            <p>{data.player1.team} • {data.player1.position}</p>
          </div>
          <div>
            <h3>{data.player2.name}</h3>
            <p>{data.player2.team} • {data.player2.position}</p>
          </div>
        </div>
      )}

      
      {data?.player1?.stats && data?.player2?.stats && renderChart()}
      
      
      {data && (!data.player1 || !data.player2) && (
        <p style={{color: 'red', marginTop: '1rem'}}>
          Error: No se pudieron encontrar ambos jugadores. 
          {data.availablePlayers && (
            <div>
              <strong>Jugadores disponibles:</strong><br/>
              {data.availablePlayers.join(', ')}
            </div>
          )}
        </p>
      )}

      
      {!data && (
        <div style={{marginTop: '2rem', color: '#ccc'}}>
          <p><strong>Ejemplos para probar:</strong></p>
          <p>LeBron James vs Stephen Curry</p>
          <p>Luka Doncic vs Giannis Antetokounmpo</p>
          <p>Nikola Jokic vs Joel Embiid</p>
        </div>
      )}
    </div>
  );
}

export default App;