import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

export default function EditStudent()
{
    const [id, setId] = useState("");
    const [name, setname] = useState("");
    const [place, setplace] = useState("");
    const [phone, setphone] = useState("");
    const[validation,setValidation]=useState(false)
    const navigate=useNavigate()
    const { studentid } = useParams();//we can access data id inside url///object destructruing
    // console.log(studentid);//to see in console
    // const [studentData, setStudentData] = useState({});
    useEffect(() =>
    {
        fetch("http://localhost:8000/students/"+studentid)
        .then((res) => res.json())
            .then((data) => {
                console.log(data);
                
                setId(data.id);
                setname(data.name);
                setplace(data.place);
                setphone(data.phone)
        })
        .catch((err)=>console.log(err.message)
        )
    },[])
    const handleSubmit = (e) =>
    {
        e.preventDefault();
        const studentData = { id, name, place, phone };//after clicking save   
        // console.log(studentData);
        fetch('http://localhost:8000/students/'+studentid, {
            method: 'PUT',//update the existng data if it not had it creates the data
            headers: {
                'content-type': 'application/json'
            },
         
        
        // fetch('http://localhost:8000/students', {
        //     method: 'POST',//store value in api
        //     headers: {
        //         'content-type': 'application/json'
        //     },
        //     // we have data in json sp content-type, and also we can pass authorization but we dont need
            body:JSON.stringify(studentData)//convert javascript object to json format
        }
        )//in fetch fn we can pass 2nd parameter
            .then((res) => {
                // alert("Student Data Saved Successfully");
                alert("student data updated success fully");
                navigate("/");
            })
        .catch((err)=>console.log(err.message)
        )
    }
    return (
       
        // <h1>Editing Student Detail</h1>
                <div className="container">
            <h2>Edit student Details</h2>
            <form onSubmit={handleSubmit}>
                <label htmlFor="id">ID:</label>
                <input type="text" id="id" value={id} name="id" required onChange={e => setId(e.target.value)} onMouseDown={()=>setValidation(true)}//to mainatin state while changing vakue
                />
                {id.length == 0 && validation && <span className="errorMsg">Please Enter Your id</span>}

                 <label htmlFor="name">Name:</label>
                <input type="text" id="name" name="name" value={name} required onChange={e => setname(e.target.value)} onMouseDown={()=>setValidation(true)}/>
                {name.length == 0 && validation && <span className="errorMsg">Please Enter Your name</span>}
                
                 <label htmlFor="place">Place:</label>
                <input type="text" id="place" name="place" value={place}  required onChange={e=>setplace(e.target.value)} onMouseDown={()=>setValidation(true)}/>
                {place.length == 0 && validation && <span className="errorMsg">Please Enter Your place</span>}

                 <label htmlFor="phone">Phone:</label>
                <input type="text" id="phone" name="phone" value={phone} required onChange={e => setphone(e.target.value)} onMouseDown={()=>setValidation(true)}/>{/*to get value in input value in react app not in dom - onchnage*/}
                {phone.length == 0 && validation && <span className="errorMsg">Please Enter Your phone number</span>}
                <div>
                    <button className="btn btn-save">Update</button>
                    <Link to="/" className="btn btn-back">Back</Link>
                    </div>
            </form>
            </div>
    )
}