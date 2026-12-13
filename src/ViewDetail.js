import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom"

export default function ViewDetail()
{
    // console.log(useParams());
    
    const { studentid } = useParams();//we can access data id inside url///object destructruing
    // console.log(studentid);//to see in console
    const [studentData, setStudentData] = useState({});
    useEffect(() =>
    {
        fetch("http://localhost:8000/students/"+studentid)
        .then((res) => res.json())
        .then((data)=>setStudentData(data))
        .catch((err)=>console.log(err.message)
        )
    },[])
    return (
        // <h1>View Student</h1>
        <div className="container">
            <h1>Student Details</h1>
            {studentData && <div className="details">
                <p><strong>ID:</strong>{studentData.id}</p>
                <p><strong>Name:</strong>{studentData.name}</p>
                <p><strong>Place:</strong>{studentData.place}</p>
                <p><strong>Phone:</strong>{studentData.phone}</p>
            </div>
            }
            <Link to="/" className="btn btn-back">Back</Link>
        </div>
    )
}
//state is used for rendering if we need to change anything on UI