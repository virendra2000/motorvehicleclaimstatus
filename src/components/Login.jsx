import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"
import { useNavigate } from 'react-router-dom';
import { useState } from "react";
import { toast, ToastContainer } from 'react-toastify';
// import axios from "axios";

const Login = () => {
    const navigate = useNavigate();
    const [userData, setUserData] = useState({ 
            name: '',
            mobileNo: '',
            emailId: '',
            password: '',
            role: '',
            latitude: '',
            longitude: ''
    });

    const [location, setLocation] = useState({
        userLatitude: null,
        userLongitude: null,
        error: null,
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setUserData({ ...userData, [name]: value });
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        // ... (Your login logic remains the same)
        if(userData.emailId === "dhirajkalwar57@gmail.com" && userData.password === "Dhiraj@123") {
            toast.success('Login Successful!', {
                autoClose:2000,
                className: 'bg-white text-green-400 dark:text-white dark:bg-slate-600 font-bold',
            });
            setTimeout(() => {
                navigate('/');
            },2200)
        } else {
            toast.error('Invalid Credentials', {
                autoClose:2000,
                className: 'bg-white text-green-400 dark:text-white dark:bg-slate-600 font-bold',
            });
        }
    };
    
    // New function to handle the geolocation request on button click
    const handleGetLocation = () => {
        if ("geolocation" in navigator) {
            toast.info("Requesting your location...", { autoClose: 1500 });
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    setLocation({
                        latitude: position.coords.latitude,
                        longitude: position.coords.longitude,
                        error: null,
                    });
                    toast.success('Location fetched successfully!', { autoClose: 2000 });
                },
                (error) => {
                    setLocation({
                        latitude: null,
                        longitude: null,
                        error: error.message,
                    });
                    toast.error(`Geolocation error: ${error.message}`, {
                        autoClose: 2000,
                        className: 'bg-white text-red-400 dark:text-white dark:bg-slate-600 font-bold',
                    });
                }
            );
        } else {
            setLocation({
                latitude: null,
                longitude: null,
                error: "Geolocation is not supported by your browser.",
            });
            toast.error("Geolocation is not supported by your browser.", {
                autoClose: 2000,
                className: 'bg-white text-red-400 dark:text-white dark:bg-slate-600 font-bold',
            });
        }
    };
    const handleSignUp = (e) => {
      e.preventDefault();
      if (!location.latitude || !location.longitude) {
          toast.error('Please click "Get My Location" to proceed with signup.', {
            autoClose: 3000,
            className: 'bg-white text-red-500 font-bold',
          });
          return;
      }
      else {
        userData.latitude = location.userLatitude;
        userData.longitude = location.userLongitude;
        toast.success('Sign Up Successful!', {
          autoClose: 2000,
          className: 'bg-white text-green-400 font-bold',
        });
        setTimeout(() => {
          navigate('/');
        }, 2200);
      }
    };
  return (
    <>
    <ToastContainer/>
    <div className="min-h-screen flex items-center justify-center bg-blue-600">
    <div className="flex w-full flex-col gap-6 items-center justify-center">
      <Tabs defaultValue="login">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="login" className="w-full">Sign In</TabsTrigger>
          <TabsTrigger value="signup" className="w-full">Sign Up</TabsTrigger>
        </TabsList>
        <TabsContent value="login">
          <Card>
            <CardHeader>
              <CardTitle>Login into your Account</CardTitle>
              <CardDescription>
                Enter your email below to login to your account
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-6">
              <form className="flex flex-col gap-4" onSubmit={handleLogin}>
              <div className="grid gap-3">
                <Label htmlFor="emailId">Email</Label>
                <Input id="emailId"
                    type="email"
                    placeholder="Email Address"
                    value={userData.emailId}
                    onChange={handleInputChange}
                    name="emailId"
                required/>
              </div>
              <div className="grid gap-3">
                <Label htmlFor="password">Password</Label>
                <Input id="password" 
                    type="password"
                    placeholder="Password"
                    value={userData.password}
                    onChange={handleInputChange}
                    name="password"
                required/>
              </div>
              <div className="grid gap-3">
                <Label htmlFor="role">Select Role</Label>
                <input list="roles" id="role"
                    type="text"
                    placeholder="Select Role"
                    value={userData.role}
                    onChange={handleInputChange}
                    name="role" className="px-2 py-2"
                required/>
                <datalist id="roles">
                  <option value="User"></option>
                  <option value="Approver"></option>
                  <option value="Admin"></option>
                </datalist>
              </div>
              <Button className="w-full mt-4" type="submit">Sign In</Button>
              </form>
            </CardContent>
            <CardFooter>
              
            </CardFooter>
          </Card>
        </TabsContent>
        <TabsContent value="signup">
          <Card>
            <CardHeader>
              <CardTitle>Create your Account</CardTitle>
              <CardDescription>
                Enter your details below to create a new account.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-6">
              <div className="flex flex-row gap-4">
                <div className="grid gap-3">
                  <Label htmlFor="email">Name</Label>
                  <Input id="username" 
                        type="text" 
                        placeholder="Name"
                        value={userData.name}
                        onChange={handleInputChange}
                        name="name" required/>
                </div>
                <div className="grid gap-3">
                  <Label htmlFor="mobilenumber">Mobile Number</Label>
                  <Input id="mobilenumber" 
                        type="text" 
                        placeholder="Mobile Number"
                        value={userData.mobileNo}
                        onChange={handleInputChange}
                        name="mobileNo" required />
                </div>
              </div>
              <div className="flex flex-row gap-4">
                <div className="grid gap-3">
                  <Label htmlFor="signup-email">Email</Label>
                  <Input id="signup-email" type="email" placeholder="Email" />
                </div>
                <div className="grid gap-3">
                  <Label htmlFor="signup-password">Password</Label>
                  <Input id="signup-password" type="password" placeholder="Password" />
                </div>
              </div>

              {/* Button to trigger location request */}
              <Button onClick={handleGetLocation}>Get My Location</Button>
            </CardContent>
            <CardFooter>
              <Button className="w-full">Sign Up</Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
    </div>
    </>
  )
}
export default Login;