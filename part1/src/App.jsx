const Hello = (props) => {
  console.log(props);
  return (
    <div>
      <p>Hello {props.name}, you are {props.age} years old.</p>
    </div>
  )
}

const App = () => {

  const nimi = 'Hawau'
  const ika = 10

  return (
    <div>
      <h1>Greetings</h1>
      <Hello name="Alice" age={25 + 8} />
      <Hello name={nimi} age={ika} />
    </div>
  )
}

export default App;