import React,{useState} from 'react';
import './App.css';

class EX6 extends Component {
  constructor(props) {
    super(props);
    this.state = {
      equipe1: '',
      equipe2: '',
      date: '',
      buteur: '',
      equipeSelect: '',
      minute: '',
      matches: [],
    };
  }

  handleInputChange = (event) => {
    const { name, value } = event.target;
    this.setState({ [name]: value });
  };

  handleSelectChange = (event) => {
    this.setState({ equipeSelect: event.target.value });
  };

  handleAjouterMatch = () => {
    const { equipe1, equipe2, date, buteur, minute, matches } = this.state;
    const match = { equipe1, equipe2, date, buteur, minute };
    this.setState((state) => ({
      matches: [...this.state.matches, match],
      equipe1: '',
      equipe2: '',
      date: '',
      buteur: '',
      minute: '',
    }));
  };

  render() {
    return (
      <div>
        <h1>EX6</h1>
        <div>
          <label>Équipe 1:</label>
          <input
            type="text"
            name="equipe1"
            value={this.state.equipe1}
            onChange={this.handleInputChange}
          />
        </div>
        <div>
          <label>Équipe 2:</label>

          <input type="text" name="equipe2" value={this.state.equipe2} onChange={this.handleInputChange}
          />
        </div>
        <div>
          <label>Date du match:</label>
          <input
            type="date"
            name="date"
            value={this.state.date}
            onChange={this.handleInputChange}
          />
        </div>
        <div>
          <label>Equipe:</label>
          <select
            name="equipeSelect"
            value={this.state.equipeSelect}
            onChange={this.handleSelectChange}
          >
            <option value={this.state.equipe1}>{this.state.equipe1}</option>
            <option value={this.state.equipe2}>{this.state.equipe2}</option>
          </select>
        </div>
        <div>
          <label>Joueur buteur:</label>
          <input
            type="text"
            name="buteur"
            value={this.state.buteur}
            onChange={this.handleInputChange}
          />
        </div>
        <div>
          <label>Minute du but:</label>
          <input
            type="text"
            name="minute"
            value={this.state.minute}
            onChange={this.handleInputChange}
          />
        </div>
        <button onClick={this.handleAjouterMatch}>Ajouter JOUEUR</button>
        <table border="0">
          <thead>
            <tr>
              Équipe 1
              Équipe 2
              Date
              Buteur
              Minute
            </tr>
          </thead>
          <tbody>
            {this.state.matches.map((match, index) => (
              <tr key={index}>
                <td>{match.equipe1}</td>
                <td>{match.equipe2}</td>
                <td>{match.date}</td>
                <td>{match.buteur}</td>
                <td>{match.minute}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
}

export default EX6;



