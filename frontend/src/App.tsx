import './App.css'
import teamsData from './CollegeBasketballTeams.json'

function Welcome() {
  return <h1>March Madness Basketball Team Lineups</h1>;
}

// separate TeamCard component to display each team's information
function TeamCard({ school, name, city, state }: { 
  school: string; name: string; city: string; state: string 
}) {
  return (
    <div>
      <h2>{school} {name}</h2>
      <p>Mascot: {name}</p>
      <p>Location: {city}, {state}</p>
    </div>
  );
}

// TeamList uses TeamCard to render each team in the teamsData
function TeamList() {
  const teams = teamsData.teams;
  return (
    <div>
      {teams.map((team) => (
        <TeamCard {...team}
        />
      ))}
    </div>
  );
}

function App() {
  return (
    <>
      <Welcome />
      <TeamList />
    </>
  )
}

export default App