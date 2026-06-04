import './App.css';
import UserList from './UserList';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <div className="hero">
          <h1>React User Directory</h1>
          <p>Simple list of users fetched from an API.</p>
        </div>
      </header>
      <main className="content">
        <UserList />
      </main>
    </div>
  );
}

export default App;
