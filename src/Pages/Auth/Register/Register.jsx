import React from "react";
import { useForm } from "react-hook-form";
import useAuth from "../../../hooks/useAuth";
import { Link, useLocation, useNavigate } from "react-router";
import SocialLogin from "../SocialLogin/SocialLogin";
import axios from "axios";

const Register = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const { registerUser, updateUserProfile } = useAuth();
  const location = useLocation()
  const navigate = useNavigate()

  const handleRegistration = (data) => {
    console.log("hello", data.photo[0]);
    console.log(data)
    registerUser(data.email, data.password)
      .then((res) => {
        console.log(res.user);
        // get the photo and store photo url
        const formData = new FormData()
        const profileImage = data.photo[0];
        formData.append('image', profileImage)
        
        const imageApiURL = `https://api.imgbb.com/1/upload?key=${import.meta.env. VITE_image_host_key}`
        axios.post(imageApiURL, formData)
        .then(res => {
          console.log(' after image upload ', res.data.data.url)
          // update user profile
          const userProfile = {
            displayName:data.name,
            photoURL: res.data.data.url 
          }
          updateUserProfile(userProfile)
          .then(()=> console.log('user profile updated done'))
          navigate(location?.state || '/')
          .catch(err => console.log(err))
        })
        
      })
      .catch((err) => {
        console.log(err);
      });
  };
  return (
    <div>
      <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
        <h3 className="text-3xl font-bold text-center">Welcome Back To Zap Shift</h3>
        <p className="font-semibold text-center">Please Register</p>
        <div className="card-body">
          <form onSubmit={handleSubmit(handleRegistration)}>
            <fieldset className="fieldset">
              {/* name  */}
              <label className="label">Name</label>
              <input
                type="text"
                {...register("name", { required: true })}
                className="input"
                placeholder="Enter your name"
              />
              {errors.name?.type === "required" && <p className="text-error">Name is required</p>}
              {errors.name?.type === "text" && <p className="text-error">Name is required</p>}
              {/* email  */}
              <label className="label">Email</label>
              <input type="email" {...register("email", { required: true })} className="input" placeholder="Email" />
              {errors.email?.type === "required" && <p className="text-error">Email is required</p>}
              {/* photo image  */}
              <label className="label">Photo</label>
              <input
                type="file"
                {...register("photo", { required: true })}
                className="file-input"
                placeholder="Your photo"
              />
              {errors.photo?.type === "required" && <p className="text-error">Photo is required</p>}
              {/* password */}
              <label className="label">Password</label>
              <input
                type="password"
                {...register("password", {
                  required: true,
                  minLength: 6,
                  pattern: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{7,}$/,
                })}
                className="input"
                placeholder="Password"
              />
              {errors.password?.type === "required" && <p className="text-error italic">password is required.</p>}
              {errors.password?.type === "minLength" && (
                <p className="text-error italic">password must be 6 characters or longer</p>
              )}
              {errors.password?.type === "pattern" && (
                <p className="text-error italic">
                  Password must be at least 6 characters long and contain at least one letter and one number. Special
                  characters are allowed but optional.
                </p>
              )}
              <div>
                <a className="link link-hover">Forgot password?</a>
              </div>
              <button className="btn btn-neutral mt-4">Register</button>
            </fieldset>
            <p>
              Already have an account?{" "}
              <Link state={location.state} to="/login" className="underline text-blue-400">
                Login
              </Link>
            </p>
            <SocialLogin></SocialLogin>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
