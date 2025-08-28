
import './App.css';
import { useState, useEffect } from 'react';

interface User {
  _id: string;
  username: string;
  images: string[];
}

export default function Display() {
  const [userData, setUserData] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        const response = await fetch('http://localhost:3000/user/details');
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        setUserData(data); // The API returns array of users directly
        setError(null);
      } catch (err) {
        console.error("Error fetching data:", err);
        setError('Failed to fetch data');
        setUserData([]);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  if (loading) {
    return <div className="showUserContainer">Loading...</div>;
  }

  if (error) {
    return <div className="showUserContainer">Error: {error}</div>;
  }

  return (
    <div className="showUserContainer">
      <h2>User Details</h2>
      
      {userData.length === 0 ? (
        <p>No users found</p>
      ) : (
        userData.map((user) => (
          <div key={user._id} className="userCard">
            <h3>{user.username}</h3>
            <div className="userImages">
              {user.images.map((img, idx) => (
                <img
                  key={idx}
                  src={`http://localhost:3000${img}`} // Add the full URL
                  className="userImage"
                  alt={`${user.username}-${idx}`}
                  height={100}
                  width={100}
                />
              ))}
            </div>
          </div>
        ))
      )}
    </div>
  );
}