import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function StudentTable()
{
    const [students, setStudents] = useState("")
    const navigate=useNavigate()
    const DisplayDetails = (id) =>
    {
    //    console.log(id);//To see in the console
        navigate("/student/view/" + id);
    }
    const EditDetails = (id) =>
    {
        navigate("/student/edit/" + id);
    }
    const RemoveDetails = (id) =>
    {
        if (window.confirm("Are u sure want to dete"))
        {
             fetch('http://localhost:8000/students/'+id, {
            method: 'DELETE',//update the existng data if it not had it creates the data//for deleting we dont mention headers and body if we had authorization then only we mention header and body
        }
        )//in fetch fn we can pass 2nd parameter
            .then((res) => {
                alert("student data removed success fully");
                window.location.reload();
            })
        .catch((err)=>console.log(err.message)
        )
        }
    }
    useEffect(() => {
        fetch('http://localhost:8000/students')//if promise is success
            .then((res) => res.json())
            .then((data) => {
                setStudents(data);
            }).catch((err) =>
            {
                console.log(err.message);
            })
    },[])
    return (
        <div className="container">
            <h1>Student Records</h1>
            <div className="table-container">
                <Link to="/student/create" className="btn btn-add bg-success text-white" >Add new Student</Link>
                <table>
                    <thead>
                        <th>Sl No</th>
                        <th>Name</th>
                        <th>Place</th>
                        <th>Phone</th>
                        <th>Actions</th>
                    </thead>
                    <tbody>
                        {
                           students && students.map((item,index)=>(
                                <tr key={item.id}>
                                    <td>{index+1}</td>
                                    <td>{item.name}</td>
                                    <td>{item.place}</td>
                                    <td>{item.phone}</td>
                                {/* <td>1</td>
                            <td>Boomish</td>
                            <td>Bengaluru</td>
                            <td>8270339207</td> */}

                                <td>
                                       <button onClick={ ()=>DisplayDetails(item.id)} className="btn btn-info">View</button>
                                    <button onClick={()=>{EditDetails(item.id)}} className="btn btn-primary">Edit</button>
                                       <button onClick={()=>{RemoveDetails(item.id)} } className="btn btn-danger">Delete</button>
                                </td>
                                </tr>
                            )
                        )
                        }
                    </tbody>
                </table>
            </div>
        </div>


    )
}