import './App.css';

function Box({ children }) {
  return <div className="box">{children}</div>;
}

function Photo({ onClick, label = 'Add photo' }) {
  return (
    <button type="button" className="photo-box" onClick={onClick} aria-label={label}>
      <span className="photo-plus" aria-hidden="true" />
    </button>
  );
}

function Full() {
  return (
      <div className="page">
      <Box>
      <Photo onClick={() => console.log('add photo')} />
      <Photo onClick={() => console.log('add photo')} />
      </Box>
      </div>
  );
}

export default Full;