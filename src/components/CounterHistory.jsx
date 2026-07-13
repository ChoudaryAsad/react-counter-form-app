function CounterHistory({ history }) {

  return (

    <div>

      <h3>Counter History</h3>

      <ul className="history">

        {history.map((item, index) => (

          <li key={index}>{item}</li>

        ))}

      </ul>

    </div>

  );
}

export default CounterHistory;