import { useRef, useState } from 'react';
import './App.css';

function escapeHtml(text) {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

async function toDataUrl(blobUrl) {
 const blob = await (await fetch(blobUrl)).blob();
 return new Promise ((resolve, reject) => {
  const reader = new FileReader();
  reader.onload = () => resolve(reader.result);
  reader.onerror = () => reject(reader.error);
  reader.readAsDataURL(blob);
 });
}

async function toHtml(title) {
 const sections = [];

 for (const [i, page] of document.querySelectorAll('.pages .page').entries()) {
  const figures = [];

  for (const column of page.querySelectorAll('.photo-column')) {
   const img = column.querySelector('.photo-image');	  
   const text = column.querySelector('.description').value;
   if (!img && !text.trim()) continue;	  

   const photo = img
        ? `<img src="${await toDataUrl(img.src)}" alt="${escapeHtml(img.alt)}">`
        : '';
      figures.push(`<figure>${photo}<figcaption>${escapeHtml(text)}</figcaption></figure>`);
    }

    if (figures.length) {
      sections.push(`<h2>Page ${i + 1}</h2>\n<section>${figures.join('\n')}</section>`);
    }

}

 return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(title)}</title>
<style>
  import './App.css';
</style>
</head>
<body>
<h1>${escapeHtml(title)}</h1>
${sections.join('\n')}
</body>
</html>`;
}

async function saveAsHtml(title = 'Photo Book') {
 const blob = new Blob([await toHtml(title)], { type: 'text/html;charset=utf-8' });
 const url = URL.createObjectURL(blob);

 const a = document.createElement('a');
 a.href = url;
 a.download = `${title.replace(/[\\/:*?"<>|]/g, '_')}.html`;
 document.body.appendChild(a);
 a.click();
 a.remove();

URL.revokeObjectURL(url);

}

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
        <button onClick={() => saveAsHtml()}>Save as HTML</button>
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
      <textarea
      className="description"
      placeholder="Description"
      aria-label="Photo description"
      >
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
