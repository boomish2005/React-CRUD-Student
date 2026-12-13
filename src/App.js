import {BrowserRouter,Route, Routes} from 'react-router-dom'
import './App.css';
import StudentTable from './StudentTable';
import CreateStudent from './CreateStudent';
import ViewDetail from './ViewDetail';
import EditStudent from './EditStudent';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<StudentTable />}></Route>
        <Route path='/student/create' element={<CreateStudent />}></Route>
        <Route path='/student/edit/:studentid' element={<EditStudent />}></Route>
        <Route path='/student/view/:studentid' element={<ViewDetail />}></Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
