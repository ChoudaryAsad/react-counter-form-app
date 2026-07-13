function ProgressBar({ count, max }) {

  const percentage = (count / max) * 100;

  return (

    <div>

      <h3>Progress</h3>

      <div className="progress">

        <div
          className="progress-fill"
          style={{ width: `${percentage}%` }}
        ></div>

      </div>

      <p>{percentage.toFixed(0)}%</p>

    </div>

  );
}

export default ProgressBar;