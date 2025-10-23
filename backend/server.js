import express from "express";
import cors from "cors";

const app = express();
app.use(cors());


const mockPlayers = {
  "lebron james": {
    name: "LeBron James",
    team: "Los Angeles Lakers", 
    position: "SF",
    stats: { pts: 25.3, reb: 7.3, ast: 8.3, stl: 1.3, blk: 0.5 }
  },
  "stephen curry": {
    name: "Stephen Curry",
    team: "Golden State Warriors",
    position: "PG", 
    stats: { pts: 27.5, reb: 5.3, ast: 6.8, stl: 1.2, blk: 0.3 }
  },
  "luka doncic": {
    name: "Luka Doncic",
    team: "Dallas Mavericks",
    position: "PG",
    stats: { pts: 33.9, reb: 9.2, ast: 9.8, stl: 1.4, blk: 0.5 }
  },
  "giannis antetokounmpo": {
    name: "Giannis Antetokounmpo", 
    team: "Milwaukee Bucks",
    position: "PF",
    stats: { pts: 30.4, reb: 11.5, ast: 6.5, stl: 1.2, blk: 1.1 }
  },
  "kevin durant": {
    name: "Kevin Durant",
    team: "Phoenix Suns",
    position: "SF",
    stats: { pts: 28.5, reb: 6.7, ast: 5.5, stl: 0.8, blk: 1.3 }
  },
  "jayson tatum": {
    name: "Jayson Tatum",
    team: "Boston Celtics",
    position: "SF",
    stats: { pts: 27.2, reb: 8.3, ast: 4.9, stl: 1.0, blk: 0.5 }
  },
  "nikola jokic": {
    name: "Nikola Jokic",
    team: "Denver Nuggets",
    position: "C",
    stats: { pts: 26.4, reb: 12.4, ast: 9.0, stl: 1.4, blk: 0.9 }
  },
  "joel embiid": {
    name: "Joel Embiid",
    team: "Philadelphia 76ers", 
    position: "C",
    stats: { pts: 34.7, reb: 11.0, ast: 5.6, stl: 1.2, blk: 1.7 }
  },
  "damian lillard": {
    name: "Damian Lillard",
    team: "Milwaukee Bucks",
    position: "PG",
    stats: { pts: 25.1, reb: 4.3, ast: 7.1, stl: 0.9, blk: 0.2 }
  },
  "devin booker": {
    name: "Devin Booker",
    team: "Phoenix Suns",
    position: "SG",
    stats: { pts: 27.1, reb: 4.5, ast: 6.9, stl: 0.9, blk: 0.3 }
  },
  "james harden": {
    name: "James Harden",
    team: "LA Clippers",
    position: "SG",
    stats: { pts: 17.4, reb: 5.1, ast: 8.5, stl: 1.2, blk: 0.4 }
  },
  "anthony davis": {
    name: "Anthony Davis",
    team: "Los Angeles Lakers",
    position: "PF",
    stats: { pts: 24.7, reb: 12.6, ast: 3.5, stl: 1.2, blk: 2.3 }
  }
};

app.get("/api/compare", async (req, res) => {
  const { player1, player2 } = req.query;

  if (!player1 || !player2) {
    return res.status(400).json({ error: "You must provide both player names" });
  }

  try {
    const p1Key = player1.toLowerCase();
    const p2Key = player2.toLowerCase();
    
    const p1 = mockPlayers[p1Key];
    const p2 = mockPlayers[p2Key];

    if (!p1 || !p2) {
      const availablePlayers = Object.keys(mockPlayers).map(key => mockPlayers[key].name);
      return res.status(404).json({ 
        error: "One or both players not found.",
        availablePlayers: availablePlayers,
        hint: "Try: LeBron James, Stephen Curry, Luka Doncic, Giannis Antetokounmpo, Kevin Durant, etc."
      });
    }

    res.json({ player1: p1, player2: p2 });
  } catch (error) {
    console.error("Server error:", error);
    res.status(500).json({ error: "Server error" });
  }
});


app.get("/api/players", (req, res) => {
  const players = Object.keys(mockPlayers).map(key => mockPlayers[key].name);
  res.json({ availablePlayers: players });
});

app.listen(4000, () => console.log("✅ Backend running on http://localhost:4000"));