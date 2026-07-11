import { FiKey, FiMail, FiUser } from "react-icons/fi";
import InputBox from "../components/input.component";
import { FcGoogle } from "react-icons/fc";
import { Link } from "react-router";
import AnimationWrapper from "../common/page-animation";

const UserAuthForm = ({ type }) => {
  return (
    <AnimationWrapper keyValue={type}>
      <section className="h-cover flex items-center justify-center">
        <form className="w-11/12 mx-auto max-w-md">
          <h1 className="text-4xl capitalize text-center mb-24">
            {type === "sign-in" ? "Welcome back" : "Join us today"}
          </h1>
          {type !== "sign-in" ? (
            <>
              <InputBox
                name={"fullname"}
                type={"text"}
                icon={FiUser}
                placeholder={"fullname..."}
              />
            </>
          ) : (
            <></>
          )}

          <InputBox
            name={"email"}
            type={"email"}
            placeholder={"mail@gmil.com"}
            icon={FiMail}
          />
          <InputBox
            name={"password"}
            type={"password"}
            placeholder={"password"}
            icon={FiKey}
          />
          <button className="btn-dark center mt-14 w-full" type="submit">
            {type === "sign-in" ? "Sign In" : "Sign Up"}
          </button>
          <div className="relative w-full flex items-center gap-2 my-10 opacity-30 text-black font-bold">
            <hr className="w-1/2 border-black" />
            <p>or</p>
            <hr className="w-1/2 border-black" />
          </div>
          {/*  */}
          <button className="btn-dark flex items-center justify-center gap-3 w-10/12 mx-auto">
            <FcGoogle className="w-8 h-8" />
            continue with google
          </button>
          {type === "sign-in" ? (
            <p className="mt-6 text-dark-grey text-xl text-center">
              Don't have an account?
              <Link to="/signup" className="underline text-black text-xl ml-1">
                Join us today
              </Link>
            </p>
          ) : (
            <p className="mt-6 text-dark-grey text-xl text-center">
              Already a member ?
              <Link to="/signin" className="underline text-black text-xl ml-1">
                Sign in here.
              </Link>
            </p>
          )}
        </form>
      </section>
    </AnimationWrapper>
  );
};
export default UserAuthForm;
