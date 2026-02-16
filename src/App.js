import { BrowserRouter as Router, Switch, Route } from 'react-router-dom';
import Home from './pages/Home';
import BlockDetails from './pages/BlockDetails';
import TransactionDetails from './pages/TransactionDetails';

import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Switch>
          <Route exact path="/" component={Home} />
          <Route path="/block/:blockId" component={BlockDetails} />
          <Route path="/tx/:txHash" component={TransactionDetails} />
        </Switch>
      </div>
    </Router>
  );
}

export default App;
