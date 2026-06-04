import { useEffect, useState } from 'react';
import axios from 'axios';

function UserList() {
  const [listOfUser, setListOfUser] = useState([]);

  useEffect(() => {
    axios
      .get('https://jsonplaceholder.typicode.com/users')
      .then((res) => {
        setListOfUser(res.data);
      })
      .catch((err) => {
        console.error(err);
      });
  }, []);

  return (
    <section className="user-list">
      <h1>User Directory</h1>
      <div className="user-grid">
        {listOfUser.map((user) => (
          <article className="user-card" key={user.id}>
            <h2>{user.name}</h2>
            <p>{user.email}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default UserList;
