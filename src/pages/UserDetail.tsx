// const userDetail: React.FC = () => {
//     return (
//         <div className="userpage">
//             {users.map((user) => (
//                 <div className="user-card" key={user.id}>
//                     <h2>{user.name}</h2>
//                     <p>Email: {user.email}</p>
//                     <p>Phone: {user.phone}</p>
//                     <p>Website: {user.website}</p>
//                 </div>
//             ))}
//         </div>

//     )



// };


// export default userDetail;


import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "./User_page.css";
import { useNavigate } from "react-router-dom";


interface User {
    id: number;
    name: string;
    email: string;
    phone: string;
    website: string;
    address: {
        street: string;
        suite: string;
        city: string;
        zipcode: string;
        geo: {
            lat: string;
            lng: string;
        };
    };
}

const UserDetail = () => {
    const { id } = useParams<{ id: string }>();
    const [user, setUser] = useState<User | null>(null);
    const navigate = useNavigate();


    useEffect(() => {
        fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
            .then((res) => res.json())
            .then((data) => setUser(data));
    }, [id]);

    if (!user) return <p>Loading...</p>;

    return (
        <div className="userpage">
            <div className="user-card">
                <h2>{user.name}</h2>
                <p>Email: {user.email}</p>
                <p>Phone: {user.phone}</p>
                <p>Website: {user.website}</p>

                <hr />

                <h3>Address</h3>
                <p>{user.address.street}, {user.address.suite}</p>
                <p>{user.address.city}</p>
                <p>{user.address.zipcode}</p>

                <h4>Geo</h4>
                <p>Lat: {user.address.geo.lat}</p>
                <p>Lng: {user.address.geo.lng}</p>
                <button onClick={() => navigate(-1)}>
                    Back
                </button>

            </div>
        </div>
    );
};

export default UserDetail;
