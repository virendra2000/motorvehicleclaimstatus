import Navbar from "./Navbar";
import { useEffect, useState } from "react";
import { FaFileInvoice } from "react-icons/fa6";
import { VscPreview } from "react-icons/vsc";
import { BsPatchCheckFill } from "react-icons/bs";
import { FaUserTie } from "react-icons/fa6";
import { useNavigate } from 'react-router-dom';
import { MdOutlineHistoryToggleOff } from "react-icons/md";
const Home = () => {
    const navigate = useNavigate();
    const raiseClaim = () => {
        navigate('/raiseclaim');
    }
    const viewClaimStatus = () => {
        navigate('/viewclaimstatus');
    }
    const approveClaim = () => {
        navigate('/myapproval');
    }
    const approvalHistory = () => {
        navigate('/approvalhistory');
    }
    const CreateApproverAccount = () => {
        navigate('/createapproveraccount');
    }
    const [loading, setLoading] = useState(true);
    const [userData, setUserData] = useState({
        name: 'Dhiraj Kalwar',
        userEmail: 'dhirajkalwar57@gmail.com',
        role: 'User' // Possible roles: User, Approver, Admin
    });
    useEffect(() => {
        const checkLogin = async () => {
            try {
                // const response = await axios.get("http://localhost:8080/api/getuser", {
                //   withCredentials: true, 
                //   headers:{
                //     'Content-Type': 'application/json',
                //     'Authorization': `Bearer ${sessionStorage.getItem('token')}`  // <-- send JWT here
                //   }
                // });
                // console.log(response.data)
                // setUserData(response.data); 
            } catch (err) {
                console.log(err)
                setUserData(null); 
            } finally {
                setLoading(false)
            }
        };
        checkLogin();   
    }, []);
    
    return (
        <>
            <div className="dashboard h-screen flex flex-col bg-slate-100">
                <Navbar />
                <div className="p-5">
                    <h1 className="text-3xl font-bold">Dashboard</h1>
                    <div className="cards mt-5 p-4 flex flex-row gap-2">
                        {userData?.role === "User" && (
                            <>
                                <div onClick={raiseClaim} className="card-box p-5 gap-4 flex flex-col items-center justify-center bg-white shadow-md shadow-gray-400 rounded-lg cursor-pointer">
                                    <FaFileInvoice size="40"/>
                                    <span className="text-xl font-bold">Raise Claim</span>
                                </div>
                                <div onClick={viewClaimStatus} className="card-box p-5 gap-4 flex flex-col items-center justify-center bg-white shadow-md shadow-gray-400 rounded-lg cursor-pointer">
                                    <VscPreview size="40"/>
                                    <span className="text-xl text-center font-bold">View <br/>Claim Status</span>
                                </div>
                            </>
                        )}
                        {userData?.role === "Approver" && (
                            <>
                                <div onClick={approveClaim} className="card-box p-5 gap-4 flex flex-col items-center justify-center bg-white shadow-md shadow-gray-400 rounded-lg cursor-pointer">
                                    <BsPatchCheckFill size="40"/>
                                    <span className="text-xl font-bold">Approve Claim</span>
                                </div>
                                <div onClick={approvalHistory} className="card-box p-5 gap-4 flex flex-col items-center justify-center bg-white shadow-md shadow-gray-400 rounded-lg cursor-pointer">
                                    <MdOutlineHistoryToggleOff size="40"/>
                                    <span className="text-xl text-center font-bold">View <br/>Approval History</span>
                                </div>
                            </>
                        )}
                        {userData?.role === "Admin" && (
                            <>
                                <div onClick={CreateApproverAccount} className="card-box p-5 gap-4 flex flex-col items-center justify-center bg-white shadow-md shadow-gray-400 rounded-lg cursor-pointer">
                                    <FaUserTie size="40"/>
                                    <span className="text-xl font-bold text-center">Create<br/>Approver <br/>Account</span>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
}
export default Home;