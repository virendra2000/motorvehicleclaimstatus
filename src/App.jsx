import { BrowserRouter as Router , Route , Routes } from 'react-router-dom'
import Home from './components/Home'
import Login from './components/Login'
import ErrorPage from './components/ErrorPage'
import RaiseClaim from './components/RaiseClaim'
import ViewClaimStatus from './components/ViewClaimStatus'
import MyApproval from './components/MyApproval'
import ApprovalHistory from './components/ApprovalHistory'
import ApproverAccount from './components/ApproverAccount'
import './App.css'

function App() {

  return (
    <Router>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/login' element={<Login/>} />
        <Route path='*' element={<ErrorPage/>} />
        <Route path='/raiseclaim' element={<RaiseClaim/>} />
        <Route path='/viewclaimstatus' element={<ViewClaimStatus/>} />
        <Route path='/myapproval' element={<MyApproval/>} />
        <Route path='/approvalhistory' element={<ApprovalHistory/>} />
        <Route path='/createapproveraccount' element={<ApproverAccount/>} />
      </Routes>
    </Router>
  )
}

export default App
