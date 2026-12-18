
import './App.css';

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
      <Photo onClick={() => console.log('add photo')} />
    </div>
  );
}

export default Full;
