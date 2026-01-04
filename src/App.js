// import React, {useState} from 'react';

// function Joueur() {

//   const [date, setDate] = useState('');
//   const [minute, setMinute] = useState('');
//   const [equipesnow, setEquipesnow] = useState([]) ;
//   const [goalinClb, setClb] = useState('');
//   const [scorrer, setScorrer] = useState('');
//   const [goalsData, setGoalsData] = useState([]);

  
//   const clubs = ['barca', 'real' , 'manutd'] ;
//   const players = {
//     'barca': ['lewandowski', 'yamal', 'gavi' ],
//     'real' : ['camavinga', 'bellingham' ],
//     'manutd': ['casemiro', 'maguire', 'rashford'],
//   };


//   const club1 = (e) => {
//     const selected1 = e.target.value;
//     if (!equipesnow.includes(selected1) && equipesnow.length < 2) {
//       setEquipesnow([...equipesnow, selected1]);
//     }
//   };

//   const club2 = (e) => {
//     const selected2 = e.target.value;
//     if (!equipesnow.includes(selected2) && equipesnow.length < 2) {
//       setEquipesnow([...equipesnow, selected2]);
//     }
//   };

//   const goal = (e) =>{
//     setClb(e.target.value)  ;
//   }

//   const player = (e) => {
//     setScorrer(e.target.value)
//   }

//   const scoringClubs = clubs.filter((club) => equipesnow.includes(club));

//   const addGoal = () => {
//     if (date && goalinClb && scorrer && minute) {
//       const newGoal = {
//         club: goalinClb,
//         player: scorrer,
//         minute: minute
//       };

//       setGoalsData([...goalsData, newGoal]);
//       setMinute('');// vider l input 
//     }
//   };

//   const getTotalGoals = () => {
//     return goalsData.length;
//   };


//   return (
//     <div>
//       Club 1 : <select name='clb' onChange={club1}>
//       <option disabled>club 1</option>
//         {clubs.map((c) => {
//           return <option key={c}>{c}</option>
//         })}
//       </select>
       
//       Club 2 : <select name='clb' onChange={club2}>
//       <option disabled>club 2</option>
//         {clubs.map((c) => {
//           return <option key={c}>{c}</option> 
//         })}
//       </select><br/>

//       Date : <input type='date' value={date} onChange={(e) => setDate(e.target.value)}/><br/>

//       Scoring : <select name='slct2' onChange={goal}>
//         {scoringClubs.map((n) => {
//           return <option key={n} value={n}>{n}</option>
//         })}
//       </select><br/>
      
//       Player : 

//       <select name="player" onChange={player}>
//         <option disabled>player</option>
//         {goalinClb &&  players[goalinClb].map((p) => (
//           <option key={p} value={p}> {p} </option>
//         ))}
//       </select>
    

//       Minute : <input value={minute} onChange={(e) => setMinute(e.target.value)}/><br/>

//       <button onClick={addGoal}>Add Goal</button><br />

//       <button onClick={getTotalGoals}>Show Goals</button>

//       {goalsData.length > 0 && (
//         <table>
//           <thead>
//             <tr>
//               <th>Club</th>
//               <th>Player</th>
//               <th>Minute</th>
//             </tr>
//           </thead>
//           <tbody>
//             {goalsData.map((goal) => (
//               <tr>
//                 <td>{goal.club}</td>
//                 <td>{goal.player}</td>
//                 <td>{goal.minute}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       )}

//       Total Goals: {getTotalGoals()}
//       </div>
//   );
        
// }

// ? meth 2

// import React, { useState } from "react";

// const TPGestionMatch = () => {

//   // Data to fill the lists (DB)
//   const players = {
//     barca: ["lewandowski", "yamal", "gavi"],
//     real: ["camavinga", "bellingham"],
//     manutd: ["casemiro", "maguire", "rashford"],
//   };

//   // State for managing matches and goals (useStates)
//   const [match, setMatch] = useState({
//     equipe1: "",
//     equipe2: "",
//     date: "",
//     buts1: [],
//     buts2: [],
//     selectedEquipe: "",
//     joueur: "",
//     minute: "",
  
//   });


//   const [listeMatch, setListeMatch] = useState([]);

//   // Function to update match state +
//   const getValue = (event) => {
//     if (event.target.value !== "" || event.target.value > 0) { //checking if the inputs are full
//       setMatch({
//         ...match, 
//         [event.target.name]: event.target.value,
//       });
//     }
//   };



//   // Function to add a goal +
//   const addGoal = () => {
//     if (match.selectedEquipe === match.equipe1) {
//       setMatch((prevMatch) => ({
//         ...prevMatch,
//         buts1: [...match.buts1, { joueur: match.joueur, minute: match.minute }],
//         selectedEquipe: "", // Clear the selectedEquipe field after adding a goal
//         joueur: "",         // Clear the joueur field after adding a goal
//         minute: "", }
//       ));
    
//     } else if (match.selectedEquipe === match.equipe2) {
//       setMatch((prevMatch) => ({
//         ...prevMatch,
//         buts2: [...match.buts2, { joueur: match.joueur, minute: match.minute }],
//         selectedEquipe: "", // Clear the selectedEquipe field after adding a goal
//         joueur: "",         // Clear the joueur field after adding a goal
//         minute: "",         
//       }));
//     }
//   };

//   // Function to add a match to the list +
//   const addMatch = () => {
//     setListeMatch([...listeMatch, match]);
//     setMatch({
//       equipe1: "",
//       equipe2: "",
//       date: "",
//       buts1: [],
//       buts2: [],
//       selectedEquipe: "",
//       joueur: "",
//       minute: "",
//     });
//   };

//   // JSX content for rendering the component's user interface
//   return (
//     <div>
//       <div>
//         Equipe1:
//         <select name="equipe1" onChange={getValue}>
//           <option disabled>Choose Equipe1</option>
//             {Object.keys(players)
//             .filter((eqp) => eqp !== match.equipe2 )
//             .map((team) => (
//               <option key={team} value={team}> {team} </option>
//             ))}
//         </select>
//         <br />
          
//         Equipe2:
//         <select name="equipe2" onChange={getValue}>
//             <option disabled selected>Choose Equipe2</option>
//             {Object.keys(players)
//               .filter((eqp) => eqp !== match.equipe1 )
//               .map((team) => (
//               <option key={team} value={team}> {team} </option>
//             ))}
//         </select>
//         <br />
          
//         Date:
//         <input type="date" name="date" onChange={getValue} />
//         <br />
          
//         <h5>Les buts</h5>
          
//         Equipe:
//         <select name="selectedEquipe" onChange={getValue}>
//           <option disabled >Choose Equipe to add goal</option>
//           <option>{match.equipe1}</option>
//           <option>{match.equipe2}</option>
//         </select>
//         <br />
          
//         Joueur:
//         {players[match.selectedEquipe] && (
//           <select name="joueur" onChange={getValue}>
//             {players[match.selectedEquipe].map((player) => (
//               <option key={player}>{player}</option>
//             ))}
//           </select>
//         )}
//         <br />
            
//         Minute:
//         <input type="number" name="minute" onChange={getValue} />
//         <br />
            
//         <input
//           type="button"
//           value="Add Goal"
//           onClick={addGoal}
//           style={{ backgroundColor: "green", color: "white" }}
//         />
//         <br />
            
//         <input
//           type="button"
//           style={{ backgroundColor: "green", color: "white" }}
//           value="Add Match"
//           onClick={addMatch}
//         />
//       </div>

//       <div style={{ backgroundColor: "#eeffff" }}>
//         <h5>Lite des Matchs</h5>
//         <table>
//           <thead>
//             <tr>
//               <th>Date</th>
//               <th>Equipe1</th>
//               <th>Equipe2</th>
//               <th>Buts Equipe1</th>
//               <th>Buts Equipe2</th>
//             </tr>
//           </thead>
//           <tbody>
//             {listeMatch.map((match) => (
//               <tr key={match.date}>
//                 <td>{match.date}</td>
//                 <td>{match.equipe1}</td>
//                 <td>{match.equipe2}</td>
//                 <td>
//                   <b>Goals: {match.buts1.length}</b>
//                   <ol>
//                     {match.buts1.map((j, index) => (
//                       <li key={index}>{j.joueur} à {j.minute}</li>
//                     ))}
//                   </ol>
//                 </td>
//                 <td>
//                   <b>Goals: {match.buts2.length}</b>
//                   <ol>
//                     {match.buts2.map((j, index) => (
//                       <li key={index}>{j.joueur} à {j.minute}</li>
//                     ))}
//                   </ol>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default TPGestionMatch;


//! classes

import React, { Component } from 'react';

class Footbawl extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      match: {
        equipe1: '',
        equipe2: '',
        date: '',
        goals1: [],
        goals2: [],
      },

      listeMatchs: [], // helps to show the table

      buts: {
        equipeSelectee: '',
        joueur: '',
        min: '',
      },
    };

    //? DB

    this.listeEquipes = [
      {
        nomEquipe: 'barca',
        joueurs: ['lewandowski', 'gavi'],
      },
      {
        nomEquipe: 'real',
        joueurs: ['bellingham', 'camavinga'],
      },
      {
        nomEquipe: 'arsenal',
        joueurs: ['odegard', 'saka', 'havertz', 'taher'],
      },
    ];
  }

  //? Functions

  getValue = (event) => {
    const { name, value } = event.target;
    this.setState({
      match: {
        ...this.state.match,
        [name]: value,
      },
    });
    // console.log('equipe1 : '+ this.state.match.equipe1)
  };

  getButs = (event) => {
    const { name, value } = event.target;
    this.setState({
      buts: {
        ...this.state.buts,
        [name]: value,
      },
    });
  };

  addGoal = () => {
    if (this.state.buts.equipeSelectee == this.state.match.equipe1){
      this.setState({
        match :{
          ...this.state.match ,
          goals1 : [...this.state.match.goals1,this.state.match]
        }
      })
    }else if (this.state.buts.equipeSelectee == this.state.match.equipe2){
      this.setState({
        match :{
          ...this.state.match ,
          goals2 : [...this.state.match.goals2,this.state.match]
        }
      })
    }

  }

  addMatch = () => { 
        //ajouter le match dans la listes des match
        this.setState({
          listeMatch:[...this.state.listeMatchs,this.state.match],
  
          //initialiser le match pour ajouter d'autre buts
          match:{
            buts1:[],
            buts2:[]
          }
      })
  }

  }

  //? JSX

  render() 
    return (
      <div>
        Equipe 1:
        <select name='equipe1' onChange={this.getValue}>
          {this.listeEquipes
            .filter((eq) => eq.nomEquipe !== this.state.match.equipe2)
            .map((e) => {
              return <option> {e.nomEquipe} </option>;
            })}
        </select>

        Equipe 2:
        <select name='equipe2' onChange={this.getValue}>
          {this.listeEquipes
            .filter((eq) => eq.nomEquipe !== this.state.match.equipe1)
            .map((e) => {
              return <option>{e.nomEquipe}</option>;
            })}
        </select>

        Date:
        <input type='date' name='date' onChange={this.getValue} />

        <h3>Les buts </h3>

        equipe:
        <select name='equipeSelectee' onChange={this.getButs}>
          <option>{this.state.match.equipe1}</option>
          <option>{this.state.match.equipe2}</option>
        </select>

        joueur:
        <select name='joueur' onChange={this.getButs}>
          {this.state.listeEquipes &&
            this.state.listeEquipes
              .filter((e) => e.nomEquipe === this.state.buts.equipeSelectee)
              .map((e) => e.joueurs.map((j) => {
                return (<option>{j}</option>)
              })
              
              )
          }
        </select>

        min:
        <input type='time ' name='min' onChange={this.getButs} />

        <input type='button' value='add goal ' onClick={this.addGoal}/>

        <input type="button" style={{backgroundColor:"green",color:"white"}}  value="Add Match" onClick={this.addMatch} />

          <h5>Lite des Matchs</h5>
            <table>
                <thead>
                    <th>Date</th>
                    <th>Equipe1</th>
                    <th>Equipe2</th>
                    <th>Buts Equipe1</th>
                    <th>Buts Equipe2</th>
                </thead>

                <tbody>
                    {this.state.listeMatch.map((match)=>{
                        return (<tr>
                             <td>{match.date}</td>
                             <td>{match.equipe1}</td>
                             <td>{match.equipe2}</td>
                             <td>
                                <b>Goals: {match.buts1.length}</b>
                               
                                <ol>
                                {match.buts1.map((i) => {
                                  return(<i>{i.joueur} à {i.min}</i>)
                                })}
                                  
                                </ol>
                             </td>
                             <td>
                                <b>Goals: {match.buts2.length}</b>
                               
                                <ol>
                                {match.buts2.map((j)=>{
                                  return (<li>{j.joueur} à {j.minute}</li>)
                                })}
                                </ol>
                             </td>
                        </tr>)
                    })}
                </tbody>
            
        </table>

      </div>
      
    );
  

export default Footbawl;

  