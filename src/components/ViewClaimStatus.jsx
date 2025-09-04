import * as React from "react"
import Navbar from "./Navbar";
import { useNavigate } from 'react-router-dom';
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useState } from "react";
import { Button } from "@/components/ui/button"
const viewClaimStatus = () => {
    const [claimData, setClaimData] = useState({
            vehicleNo: "",
            rcNo: "",
            dlNo: "",
            claimRegNo: "",
            policyNo: "",
            incidentDetails: "",
            incidentLocation: "",
            claimAmount: "",
            vehicleImages: []
    });
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setClaimData({ ...claimData, [name]: value });
    };
    return (
        <>
            <div className="dashboard h-screen flex flex-col bg-slate-100">
                <Navbar/>
                <div className="p-5 flex flex-col gap-4">
                    <h1 className="text-3xl font-bold">View Claim Status</h1>

                    <div className="cards mt-5 p-4 flex flex-row gap-2 shadow-md shadow-gray-400 rounded-lg">
                        <form className="flex flex-row gap-2 w-full items-center">
                            <div className="grid gap-3">
                                <Label htmlFor="claimregno">Claim Registration Number</Label>
                                <Input id="claimregno" 
                                    type="text" 
                                    placeholder="Claim Registration No"
                                    value={claimData.claimRegNo}
                                    onChange={handleInputChange}
                                    name="claimRegNo" required/>
                            </div>
                            <Button className="w-1/5" type="submit">View Status</Button>
                        </form>
                    </div>
                    <div className="w-full p-5 shadow-md shadow-gray-400 rounded-lg">
                        <table className="table-auto w-full border-collapse border border-gray-400">
                            <thead className="bg-blue-600 text-white">
                                <tr>
                                    <th className="border border-gray-300 px-4 py-2">Claim Registration No</th>
                                    <th className="border border-gray-300 px-4 py-2">Status</th>
                                    <th className="border border-gray-300 px-4 py-2">Remarks</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td className="border border-gray-300 px-4 py-2 text-center">CLM123456</td>
                                    <td className="border border-gray-300 px-4 py-2 text-center">Under Review</td>
                                    <td className="border border-gray-300 px-4 py-2 text-center">Your claim is being processed.</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </>
    )
}
export default viewClaimStatus;