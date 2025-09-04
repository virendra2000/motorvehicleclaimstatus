import Navbar from "./Navbar"
import { useState } from "react"
import { useNavigate } from 'react-router-dom';
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
const ApproverAccount = () => {
    const [approverData, setApproverData] = useState({
            approverName: "",
            approverEmail: "",
            approverPassword: ""
    });
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setApproverData({ ...approverData, [name]: value });
    };
    return (
        <>
            <div className="dashboard h-screen flex flex-col bg-slate-100">
                <Navbar />
                <div className="p-5">
                    <h1 className="text-3xl font-bold">Create Approver Account</h1>

                    <div className="p-5 mt-5 bg-white shadow-md shadow-gray-600 rounded-lg">
                        <form className="flex flex-col gap-4">
                            <div className="grid gap-3">
                                <Label htmlFor="username">Name</Label>
                                <Input id="username" 
                                    type="text" 
                                    placeholder="Name"
                                    value={approverData.approverName}
                                    onChange={handleInputChange}
                                    name="name" required />
                            </div>
                            <div className="grid gap-3">
                                <Label htmlFor="email">Email</Label>
                                <Input id="email" 
                                    type="email" 
                                    placeholder="Email Address"
                                    value={approverData.approverEmail}
                                    onChange={handleInputChange}
                                    name="emailId" required />
                            </div>
                            <div className="grid gap-3">
                                <Label htmlFor="password">Password</Label>
                                <Input id="password" 
                                    type="password" 
                                    placeholder="Password"
                                    value={approverData.approverPassword}
                                    onChange={handleInputChange}
                                    name="password" required />
                            </div>
                            <Button className="w-1/5" type="submit">Create Account</Button>
                        </form>
                    </div>
                </div>
            </div>
        </>
    )
}
export default ApproverAccount