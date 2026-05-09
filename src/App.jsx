// import Welcome from "./components/Welcome";

// function App() {
//   return (
//     <div>
//       <Welcome name="Jiji" />
//       <Welcome name="Anu" />
//       <Welcome name="Rahul" />
//     </div>
//   );
// }

// export default App;


import Student from "./components/Student";

function App() {
  return (
    <div>
      <Student
        name="Jiji"
        course="React"
        age="23"
      />
    </div>
  );
}

export default App;




// Props are used to pass data from parent component to child component in React.