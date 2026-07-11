import { useState } from "react";
import { FiEye, FiEyeOff } from "react-icons/fi";

const InputBox = ({ name, type, id, value, placeholder, icon: Icon }) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="relative w-full mb-4">
      <input
        type={type === "password" ? (showPassword ? "text" : "password") : type}
        id={id}
        name={name}
        value={value}
        placeholder={placeholder}
        className="input-box"
      />
      {Icon && <Icon className="input-icon" />}
      {type === "password" && (
        <button
          type="button"
          className="input-icon left-auto right-4 cursor-pointer "
          onClick={() => setShowPassword((prev) => !prev)}
        >
          {showPassword ? <FiEye /> : <FiEyeOff />}
        </button>
      )}
    </div>
  );
};

export default InputBox;
