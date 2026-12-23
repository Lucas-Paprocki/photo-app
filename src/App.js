import { useRef, useState } from 'react';
import './App.css';

const PAGE_COUNT = 10; // change this to add or remove pages

function Box({ children }) {
  return <div className="box">{children}</div>;
}

function Pages({ pages }) {
  const [current, setCurrent] = useState(0);
  const last = pages.length - 1;

  return (
    <div className="pages-wrapper">
      <div className="pages">
        {pages.map((content, i) => (
          // every page stays loaded (so photos are kept), but only one shows
          <div key={i} className="page" hidden={i !== current}>
            {content}
          </div>
        ))}
      </div>

      <div className="controls">
        <button
          onClick={() => setCurrent((c) => Math.max(c - 1, 0))}
          disabled={current === 0}
        >
          Previous
        </button>
        <span>
          {current + 1} / {pages.length}
        </span>
        <button
          onClick={() => setCurrent((c) => Math.min(c + 1, last))}
          disabled={current === last}
        >
          Next
        </button>
      </div>
    </div>
  );
}

function Photo({ onAdd, label = 'Add photo' }) {
  const inputRef = useRef(null); // points to the hidden file input
  const [isDragging, setIsDragging] = useState(false);
  const [image, setImage] = useState(null); // { file, url } once a photo is added

  const setFile = (fileList) => {
    const file = Array.from(fileList).find((f) => f.type.startsWith('image/'));
    if (!file) return;
    if (image) URL.revokeObjectURL(image.url); // free the old preview
    setImage({ file, url: URL.createObjectURL(file) });
    if (onAdd) onAdd(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    setFile(e.dataTransfer.files);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  return (
    <>
      <div className ="photo-column">	   
      <button
        type="button"
        className={`photo-box${image ? ' has-image' : ''}${isDragging ? ' dragging' : ''}`}
        aria-label={image ? 'Replace photo' : label}
        onClick={() => inputRef.current.click()}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={() => setIsDragging(false)}
      >
        {image ? (
          <img className="photo-image" src={image.url} alt={image.file.name} />
        ) : (
          <span className="photo-plus" aria-hidden="true" />
        )}
      </button>
      <textarea>
      description 	  
      </textarea>  
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        hidden
        onChange={(e) => {
          setFile(e.target.files);
          e.target.value = ''; // lets you pick the same file again
        }}  
      />
    </div>	  
    </>
  );
}

function Full() {
  const pages = Array.from({ length: PAGE_COUNT }, () => (
    <Box>
      <Photo onAdd={(file) => console.log('added', file)} />
      <Photo onAdd={(file) => console.log('added', file)} />
    </Box>
  ));

  return <Pages pages={pages} />;
}

export default Full;
