import './App.css';
import Hello from './components/Hello';
import Hide from './components/Hide';
import Menu from './components/Menu';


function App() {
  return (
    <div className="App">
      <Hello name ="김군오"></Hello>
      <Hello name ="강창호"></Hello>
      <Hello name ="김기려"></Hello>
      <Hide content="숨기고 싶은 내용"></Hide>
      <Hide content="또 다른 숨기고 싶은 내용"></Hide>
      <Menu></Menu>
    </div>
  );
}

export default App;
