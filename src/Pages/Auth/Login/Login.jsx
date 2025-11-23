import React from "react";
import { useForm } from "react-hook-form";
import useAuth from "../../../hooks/useAuth";
import { Link, useNavigate } from "react-router";
import SocialLogin from "../SocialLogin/SocialLogin";
import { useLocation } from "react-router";

const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const { signInUser } = useAuth();
const location = useLocation()
console.log(location)
const navigate = useNavigate()


  const handleLogin = (data) => {
    console.log("form data", data);
    signInUser(data.email, data.password)
      .then((res) => {
        console.log(res.user);
        navigate(location?.state || '/')
      })
      .catch((err) => {
        console.log(err);
      });
  };
  return (
    <div className="card bg-base-100 w-full mx-auto max-w-sm shrink-0 shadow-2xl p-5">
      <h3 className="text-3xl font-bold text-center">Welcome Back</h3>
      <p className="font-semibold text-center">Please Login</p>
      <form className="card-body" onSubmit={handleSubmit(handleLogin)}>
        <fieldset className="fieldset">
          {/* email  */}
          <label className="label">Email</label>
          <input type="email" {...register("email", { required: true })} className="input" placeholder="Email" />
          {errors.email?.type === "required" && <p className="text-error italic">Email is required</p>}
          {/* password  */}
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
          <button className="btn btn-neutral mt-4">Login</button>
        </fieldset>
        <p>
          New To Zap Shipt?{" "}
          <Link state={location.state} to="/register" className="underline text-blue-400">
            Register
          </Link>
        </p>
        <SocialLogin></SocialLogin>
      </form>
    </div>
  );
};

export default Login;
