import * as React from "react"
import Navbar from "./Navbar";
import { useNavigate } from 'react-router-dom';
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useState } from "react";
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { ChevronDownIcon } from "lucide-react"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
const RaiseClaim = () => {
    const navigate = useNavigate();
    const [open, setOpen] = useState(false);
    const [date, setDate] = useState(null);
    const [userData, setUserData] = useState({ 
        name: '',
        mobileNo: '',
        emailId: '',
        role: '',
        latitude: '',
        longitude: ''
    });
    const [claimData, setClaimData] = useState({
        vehicleNo: "",
        rcNo: "",
        dlNo: "",
        policyNo: "",
        incidentDate: date,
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
                <Navbar />
                <div className="p-5">
                    <h1 className="text-3xl font-bold">Raise Claim Request</h1>
                    <span className="text-gray-600">Please fill in the details below to raise a claim.</span>
                    <form className="mt-5 flex flex-col gap-4 bg-white p-5 rounded-lg shadow-md shadow-gray-400">
                        <div className="flex flex-row gap-4 w-full">
                            <div className="grid gap-3">
                                <Label htmlFor="vehicleno">Vehicle No</Label>
                                <Input id="vehicleno" 
                                    type="text" 
                                    placeholder="Vehicle No"
                                    value={claimData.vehicleNo}
                                    onChange={handleInputChange}
                                    name="vehicleNo" required/>
                                </div>
                                <div className="grid gap-3">
                                    <Label htmlFor="rcno">RC Number</Label>
                                    <Input id="rcno" 
                                        type="text" 
                                        placeholder="RC No"
                                        value={claimData.rcNo}
                                        onChange={handleInputChange}
                                        name="rcNo" required />
                                </div>
                            </div>
                            <div className="flex flex-row gap-4">
                            <div className="grid gap-3">
                                <Label htmlFor="dlno">DL Number</Label>
                                <Input id="dlno" 
                                    type="text" 
                                    placeholder="DL No"
                                    value={claimData.dlNo}
                                    onChange={handleInputChange}
                                    name="dlNo" required/>
                                </div>
                                <div className="grid gap-3">
                                    <Label htmlFor="policyno">Policy Number</Label>
                                    <Input id="policyno" 
                                        type="text" 
                                        placeholder="Policy No"
                                        value={claimData.policyNo}
                                        onChange={handleInputChange}
                                        name="policyNo" required />
                                </div>
                            </div>
                            <div className="flex flex-row gap-4">
                                <div className="grid gap-3">
                                    <Label htmlFor="date">Incident Date</Label>
                                    <Popover open={open} onOpenChange={setOpen}>
                                    <PopoverTrigger asChild>
                                        <Button variant="outline" id="date" className="w-60 justify-between font-normal">
                                            {date ? date.toLocaleDateString() : "Select date"}
                                            <ChevronDownIcon />
                                        </Button>
                                    </PopoverTrigger>
                                    <PopoverContent className="w-60 overflow-x-auto p-0" align="start">
                                        <Calendar
                                            className="w-full"
                                            mode="single"
                                            selected={date}
                                            captionLayout="dropdown"
                                            onSelect={(date) => {
                                                setDate(date)
                                                setClaimData(prev => ({ ...prev, incidentDate: date }));
                                                setOpen(false)
                                            }}
                                        required/>
                                    </PopoverContent>
                                    </Popover>
                                </div>
                                <div className="grid gap-3">
                                    <Label htmlFor="incidentdetails">Incident Details</Label>
                                    <textarea id="incidentdetails" 
                                        placeholder="Enter Incident Details"
                                        className="p-2 border border-gray-300 rounded-md"
                                        value={claimData.incidentDetails}
                                        onChange={handleInputChange}
                                        name="incidentDetails" required />
                                </div>
                            </div>
                            <div className="flex flex-row gap-4">
                            <div className="grid gap-3">
                                <Label htmlFor="incidentlocation">Incident Location</Label>
                                <Input id="incidentlocation" 
                                    type="text" 
                                    placeholder="Incident Location"
                                    value={claimData.incidentLocation}
                                    onChange={handleInputChange}
                                    name="incidentLocation" required/>
                                </div>
                                <div className="grid gap-3">
                                    <Label htmlFor="claimamount">Claim Amount</Label>
                                    <Input id="claimamount" 
                                        type="text" 
                                        placeholder="Claim Amount"
                                        value={claimData.claimAmount}
                                        onChange={handleInputChange}
                                        name="claimAmount" required />
                                </div>
                            </div>
                            <div className="flex flex-col mt-4 gap-4">
                                <h1 className="text-xl font-bold">Upload Documents</h1>

                                <div className="grid w-full max-w-sm items-center gap-3">
                                    <Label htmlFor="vehicleImg">Upload Vehicle Image</Label>
                                    <Input id="vehicleImg"
                                        type="file"
                                        accept="image/png, image/jpeg"
                                        multiple 
                                        onChange={(e) => {
                                            const files = Array.from(e.target.files);
                                            setClaimData(prev => ({...prev,vehicleImages: files}));
                                        }}
                                    />
                                    <div className="flex gap-2 mt-2">
                                        {claimData.vehicleImages?.map((file, idx) => (
                                            <img 
                                                key={idx} 
                                                src={URL.createObjectURL(file)} 
                                                alt="Vehicle" 
                                                className="w-24 h-24 object-cover rounded-md border"
                                            />
                                        ))}
                                    </div>
                                </div>
                                <div className="grid w-full max-w-sm items-center gap-3">
                                    <Label htmlFor="rcDoc">Upload RC Copy</Label>
                                    <Input id="rcDoc" type="file" />
                                </div>
                                <div className="grid w-full max-w-sm items-center gap-3">
                                    <Label htmlFor="dlDoc">Upload DL Document</Label>
                                    <Input id="dlDoc" type="file" />
                                </div>
                            </div>
                            <Button className="w-1/5 mt-4" type="submit">Submit Claim</Button>
                    </form>
                </div>
            </div>
        </>
    );
}
export default RaiseClaim;