import { useState } from "react";
import "./App.css";
import { FiCamera } from "react-icons/fi"; // camera icon
import { IoClose } from "react-icons/io5"; // close icon
import Display from "./Display";
function App() {
  const [username,setUserName] = useState<string>('');
  const [images, setImages] = useState([null, null, null, null, null]);

  const handleFileChange = (e:any, index:number) => {
    const file = e.target.files[0];
    if (file) {
      const newImages = [...images];
      newImages[index] = file;
      setImages(newImages);
    }
  };

  const handleRemove = (index:number) => {
    const newImages = [...images];
    newImages[index] = null;
    setImages(newImages);
  };

  const handleSubmit = async (e:any) => {
    e.preventDefault();
 
    let formData = new FormData();
    formData.append('username', username);
    images.forEach((img) => {
      if (img) formData.append(`images`, img);
    });
 
    const res = await fetch("http://localhost:3000/user/details", {
      method: "POST",
      body: formData,
    });
 
    setImages([null, null, null, null, null]);
    setUserName('');

     console.log(await res.json());
  };

  return (
    <div className="form-container">
      <label className="inputUser">UserName: </label> <input className="inputUser" type="text" name="username" onChange={(e) => setUserName(e.target.value)} value={username}/>
     
       <form onSubmit={handleSubmit}>
        <div className="upload-grid">
          {images.map((img, index) => (
            <div key={index} className="upload-box">
              {img ? (
                <div className="preview-wrapper">
                  <img
                    src={URL.createObjectURL(img)}
                    alt={`preview-${index}`}
                    className="preview-img"
                  />
                  <button
                    type="button"
                    className="remove-btn"
                    onClick={() => handleRemove(index)}
                  >
                    <IoClose size={20} />
                  </button>
                </div>
              ) : (
                <label className="upload-placeholder">
                  <FiCamera size={28} />
                  <span>Add Photo</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileChange(e, index)}
                    hidden
                  />
                </label>
              )}
            </div>
          ))}
        </div>
        <button type="submit" className="submit-btn">
          Submit
        </button>
      </form>
      <Display />
    </div>
  );
}

export default App;
