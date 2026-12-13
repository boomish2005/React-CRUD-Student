import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function CreateStudent()
{
    const [id, setId] = useState("");
    const [name, setname] = useState("");
    const [place, setplace] = useState("");
    const [phone, setphone] = useState("");
    const[validation,setValidation]=useState(false)
    const navigate=useNavigate()
    const handleSubmit = (e) =>
    {
        e.preventDefault();
        const studentData = { id, name, place, phone };//after clicking save   
        console.log(studentData);
        
        fetch('http://localhost:8000/students', {
            method: 'POST',//store value in api
            headers: {
                'content-type': 'application/json'
            },
            // we have data in json sp content-type, and also we can pass authorization but we dont need
            body:JSON.stringify(studentData)//convert javascript object to json format
        }
        )//in fetch fn we can pass 2nd parameter
            .then((res) => {
                alert("Student Data Saved Successfully");
                navigate("/");
            })
        .catch((err)=>console.log(err.message)
        )
    }
    return (
        <div className="container">
            <h2>Add new student</h2>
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
                    <button className="btn btn-save">Save</button>
                    <Link to="/" className="btn btn-back">Back</Link>
                    </div>
            </form>
            </div>
    )
}