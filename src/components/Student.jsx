function Student(props) {
  return (
    <div>
      <h2>Name: {props.name}</h2>
      <h2>Course: {props.course}</h2>
      <h2>Age: {props.age}</h2>
    </div>
  );
}

export default Student;




// function Student({ name, course, age }) {
//   return (
//     <div>
//       <h2>{name}</h2>
//       <h2>{course}</h2>
//       <h2>{age}</h2>
//     </div>
//   );
// }

// export default Student;
// 