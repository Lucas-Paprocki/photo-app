import { useRef, useState } from 'react';
import './App.css';

const PAGE_COUNT = 10;


function Box({ children }) {
  return <div className="box">{children}</div>;
}
function FlipBook ({ pages })  {
 const [current, setCurrent] = useState(0);
 const last = pages.length - 1;

 return (
  <div className = "flipbook-wrapper">
   <div className = "flipbook">
    {pages.map((content, i) => (
     <div
	key={i}
        className={'page ${i < current ? "flipped : ""}'}
	style={{zIndex: pages.length - i }}
	ref={(el) => {
	 if (el) el.insert = i != current;
	}}
	>
	 {content}
	</div>
	))}
	</div>

     <div className="controls">
      <button
       onClick={() => setCurrent((c) => Math.max(c - 1, 0))}
       disabled={current === 0 }
      >
       Previous
      </button>
      <span>
      {current + 1} / {pages.length} 
      </span>
      <button
       onClick={() => setCurrent((c) => Math.min(c + 1, last))}
       disables={current === last}
      >
       Next
       </button>
      </div>
      </div>
      );
      }

function Photo({ onAdd, label = 'Add photo' }) {
  const inputRef = useRef(null); // creates ref, points to hidden file inpit, button can open it
  const [isDragging, setIsDragging] = useState(false); // tracks dragging, auto set to false
  const [image, setImage] = useState(null); // holds images as file, url, starts as null, no image yet. 

  const setFile = (fileList) => { // 
    const file = Array.from(fileList).find((f) => f.type.startsWith('image/')); // converts list to array, ignores non image files 
    if (!file) return; // if no image was found, it stops here 
    if (image) URL.revokeObjectURL(image.url); // if there was already an image, releast preview url so browser can free memory 
    setImage({ file, url: URL.createObjectURL(file) }); // creates temp url for file 
    if (onAdd) onAdd(file); // if parent passed on onAdd function, callit with the file
  };

  const handleDrop = (e) => { // when file is dropped, prevent default overrides browser, turns off dragging state, passes into setfile 
    e.preventDefault();
    setIsDragging(false);
    setFile(e.dataTransfer.files);
  };

  const handleDragOver = (e) => { // when file is dragges, prevent default overrides browser, dragging set to true 
    e.preventDefault(); 
    setIsDragging(true);
  };

  return (
    <>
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


  return <FlipBook pages={pages} />;
}

export default Full;
