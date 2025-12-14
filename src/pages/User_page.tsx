
// import {  useState } from "react";
// import "./User_page.css";

// interface User {
//   id: number;
//   name: string;
//   email: string;
//   phone: string;
//   website: string;
// }

// const User_page = () => {
//   const [users, setUsers] = useState<User[]>([]);//โชว้ที่หน้าจอ
//   const [loading, setLoading] = useState(true);//มีโหลด/หมุน
//   const [error, setError] = useState<string | null>(null);//โชว์error

//     const fetchUsers: any async () => {
//         try {
//             setLoading(true);
//             setError(null);
//             const response = await fetch('https://jsonplaceholder.typicode.com/users');

//             if (!response.ok) {
//                 throw new Error('Failed');
//             }

//             const data = await response.json();
//             console.log("Users data:", data);
//             setUsers(data); 
//         }catch (err) {
//             setError(err instanceof Error ? err.message : 'AH error' )
//             console.error("Fetch error:", error);
//         }
//         fetchUsers();
//     }
//     return <div>User Page</div>;
// }

// export default User_page;
import { useEffect, useState } from "react";
import "./User_page.css";
import { useNavigate } from "react-router-dom";


interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
  website: string;
}

const User_page = () => {
  const [users, setUsers] = useState<User[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users/")
      .then((res) => res.json())
      .then((data: User[]) => {
        setUsers(data);
        console.log(data);
      })
      .catch((err) => {
        console.error("Error fetching users:", err);
      });
  }, []);




  const handleUserClick = (userId: number) => {
    navigate(`/user/${userId}`);
  };
  return (
    <><div className="userpage">
      {users.map((user) => (
        <div className="user-card" key={user.id}>
          <h2>{user.name}</h2>
          <p>Email: {user.email}</p>
          <p>Phone: {user.phone}</p>
          <p>Website: {user.website}</p>


          <button onClick={() => handleUserClick(user.id)}> 
            Detail
          </button>

        </div>


      ))}
    </div>
    </>

  );
};

export default User_page;
