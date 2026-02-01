
import './App.css';
import React from 'react'
import BasicInfo from './BasicInfo';


// Very Easy
//class App extends React.Component {
//   render() {
//     return (
//       <div>
//         <h1>Marilyn Castro</h1>
//         <p>Phone: 704-617-9866</p>
//         <p>Date of Birth: October 5th, 2002</p>
//       </div>
//     );
//   }
// }

// Easy 
// class App extends React.Component {
//   constructor(props) {
//     super(props);
//       this.state = {
//         person: {}
//       };
//   }
    

//   render() {
//     return (
//       <div>
//         <h1>Marilyn Castro</h1>
//         <p>Phone: 704-617-9866</p>
//         <p>Date of Birth: October 5th, 2002</p>
//       </div>
//     );
//   }
// }

// Medium
// class App extends React.Component {
//   constructor(props) {
//     super(props);
//     this.state = {
//       person: {
//         name: 'Marilyn Castro',          
//         phone: '704-617-9866',
//         dob: 'October 5th, 2002'
//       }
//     };
//   }
    

//   render() {
//     return (
//       <div>
//         {/* <h1>{this.state.person.name}</h1>
//         <p>{this.state.person.phone}</p>
//         <p>{this.state.person.dob}</p> */}
//         <BasicInfo person={this.state.person}/>
//       </div>
//     );
//   }
// }

// Hard
class App extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      people: [ 
        {
          name: 'Marilyn Castro',          
          phone: '704-617-9866',
          dob: 'October 5, 2002'
        }, 
        {
          name: 'Jane Doe',
          phone: '122-334-4556',
          dob: 'March 23, 2010'
        },
        {
          name: 'John Doe',
          phone: '222-333-4445',
          dob: 'May 16, 2000'
        }
      ]
    };
  }
  render() {
    return (
      <div className="app-container">
        {this.state.people.map((person, index) => (
          <BasicInfo key={person.id} person={person}/>
        ))}
      </div>
    );
  }
}
export default App;