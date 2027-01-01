
const Header = (props) => {
  console.log(props)
  return (
  <h1>{props.course}</h1>
  )
}

// const Content = (props) => {
//   return (
//     <div>
//       <p>{props.parts[0].name} {props.parts[0].exercises}</p> 
//       <p>{props.parts[1].name} {props.parts[1].exercises}</p>
//       <p>{props.parts[2].name} {props.parts[2].exercises}</p>
//     </div>
//   )
// }

const Part = (props) => {
  console.log(props)
  return (
    <p>{props.part.name} {props.part.exercises}</p>
  )
}

const Content = (props) => {
  console.log(props)
  return (
    <div>
      <Part part={props.parts[0]} />
      <Part part={props.parts[1]} />
      <Part part={props.parts[2]} />
    </div>
  )
}

const Total = (props) => {
  return (
    <p>Number of exercices {props.parts[0].exercises + props.parts[1].exercises + props.parts[2].exercises}</p>
  )
}


// const App = () => {

//   const parts = [
//     { name: 'Fundamentals of React', exercises: 10 },
//     { name: 'Using props to pass data', exercises: 7 },
//     { name: 'State of a component', exercises: 14 },
//   ];

//   return (
//     <>
//       <Header course="Half Stack application development" />
//       <Content parts={parts} />
//       <Total parts={parts} />
//     </>
//   )
// }


//Task 1.3

// const App = () => {
//   const course = 'Half Stack application development'
//   const part1 = {
//     name: 'Fundamentals of React',
//     exercises: 10
//   }
//   const part2 = {
//     name: 'Using props to pass data',
//     exercises: 7
//   }
//   const part3 = {
//     name: 'State of a component',
//     exercises: 14
//   }


//   return (
//     <div>
//       <h1>{course}</h1>
//       <p>{part1.name} {part1.exercises}</p>
//       <p>{part2.name} {part2.exercises}</p>
//       <p>{part3.name} {part3.exercises}</p>
//       <p>Number of exercises {part1.exercises + part2.exercises + part3.exercises}</p>
//     </div>
//   )
// }


//Task 1.4
// const App = () => {
//   const course = 'Half Stack application development'
//   const parts = [
//     {
//       name: 'Fundamentals of React',
//       exercises: 10
//     },
//     {
//       name: 'Using props to pass data',
//       exercises: 7
//     },
//     {
//       name: 'State of a component',
//       exercises: 14
//     }
//   ]

  // return (
  //   <div>
  //     <Header course={course} />
  //     <Content parts={parts} />
  //     <Total parts={parts} />
  //   </div>
  // )

  //Alternatively

  // return (
  //   <div>
  //     <h1>{course}</h1>
  //     <p>{parts[0].name} {parts[0].exercises}</p>
  //     <p>{parts[1].name} {parts[1].exercises}</p>
  //     <p>{parts[2].name} {parts[2].exercises}</p>
  //     <p>Number of exercises {parts[0].exercises + parts[1].exercises + parts[2].exercises}</p>
  //   </div>
  // )

// }


// Task 1.5

const App = () => {
  const course = {
    name: 'Half Stack application development',
    parts: [
      {
        name: 'Fundamentals of React',
        exercises: 10
      },
      {
        name: 'Using props to pass data',
        exercises: 7
      },
      {
        name: 'State of a component',
        exercises: 14
      }
    ]
  }

  return (
    <div>
      <Header course={course.name} />
      <Content parts={course.parts} />
      <Total parts={course.parts} />
    </div>
  )
}


export default App;