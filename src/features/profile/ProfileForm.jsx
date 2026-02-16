import { useForm } from "react-hook-form";
import useAuthContext from "../../hooks/useAuthContext";
import { useEffect, useState } from "react";
import { FiUser, FiMail, FiPhone, FiLock, FiEye, FiEyeOff, FiEdit2 } from "react-icons/fi";
import AlertError from "../../components/AlertError";
import AlertSuccess from "../../components/AlertSuccess";

const ProfileForm = () => {
  const { register, handleSubmit, setValue, formState: { errors, isSubmitting } } = useForm();
  const [isEditing, setIsEditing] = useState(false);
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const { user, updateUserProfile, changePassword, errorMsg } = useAuthContext();
  const [successMsg, setSuccessMsg] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [passwordSuccess, setPasswordSuccess] = useState("");

  useEffect(() => {
    if (user) Object.keys(user).forEach(key => setValue(key, user[key]));
  }, [user, setValue]);

  const onSubmitProfile = async (data) => {
    setSuccessMsg("");
    const result = await updateUserProfile(data);
    if (result.success) {
      setSuccessMsg("Profile updated successfully!");
      setIsEditing(false);
    }
  };

  const onSubmitPassword = async (data) => {
    setPasswordError("");
    setPasswordSuccess("");

    if (data.new_password !== data.confirm_password) {
      setPasswordError("Passwords do not match");
      return;
    }

    const result = await changePassword({
      current_password: data.current_password,
      new_password: data.new_password
    });

    if (result.success) {
      setPasswordSuccess("Password changed successfully!");
      setIsChangingPassword(false);
    } else {
      setPasswordError(result.message);
    }
  };

  const passwordInput = (label, fieldName, showState, toggleShow) => (
    <div className="relative">
      <label>{label}</label>
      <input
        type={showState ? "text" : "password"}
        {...register(fieldName, { required: true })}
        className="w-full px-3 py-2 rounded-lg border border-gray-600 bg-gray-700 text-gray-100"
      />
      <span
        className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-gray-300"
        onClick={() => toggleShow(prev => !prev)}
      >
        {showState ? <FiEyeOff /> : <FiEye />}
      </span>
    </div>
  );

  return (
    <div className="bg-gray-900 text-gray-100 rounded-2xl shadow-lg border border-gray-700 overflow-hidden max-w-4xl mx-auto my-8">
      <div className="h-32 bg-gray-800 relative">
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
      </div>

      <div className="px-8 pb-8">
        {/* Header */}
        <div className="relative flex justify-between items-end -mt-12 mb-8">
          <div className="flex items-end">
            <div className="relative group">
              <div className="w-24 h-24 rounded-full bg-gray-700 p-1 shadow-lg">
                <div className="w-full h-full rounded-full bg-gray-600 flex items-center justify-center text-gray-400 text-4xl overflow-hidden">
                  {user?.image ? <img src={user.image} alt="Profile" className="w-full h-full object-cover" /> : <FiUser />}
                </div>
              </div>
            </div>
            <div className="ml-6 mb-2">
              <h1 className="text-2xl font-bold text-white font-heading uppercase">{user?.first_name} {user?.last_name}</h1>
              <p className="text-gray-400 text-sm flex items-center gap-1"><FiMail size={14} /> {user?.email}</p>
            </div>
          </div>

          {!isEditing && (
            <button
              onClick={() => setIsEditing(true)}
              className="flex items-center gap-2 px-4 py-2 border border-gray-600 rounded-lg hover:border-red-500 hover:text-red-500 transition-colors text-sm font-bold uppercase tracking-wide"
            >
              <FiEdit2 size={14} /> Edit Profile
            </button>
          )}
        </div>

        {/* Messages */}
        <div className="mb-6 space-y-2">
          {errorMsg && <AlertError message={errorMsg} onClose={() => { }} />}
          {successMsg && <AlertSuccess message={successMsg} onClose={() => setSuccessMsg("")} />}
        </div>

        {/* Profile Form */}
        {isEditing && (
          <form onSubmit={handleSubmit(onSubmitProfile)}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-6">
                <h3 className="text-lg font-bold text-white border-b border-gray-700 pb-2 uppercase tracking-wide">Personal Information</h3>
                <div>
                  <label>First Name</label>
                  <input
                    type="text"
                    disabled={!isEditing}
                    {...register("first_name", { required: "First name is required" })}
                    className={`w-full px-3 py-2 rounded-lg border ${!isEditing ? "bg-gray-700 text-gray-400 border-gray-600" : "border-gray-500 text-gray-100"}`}
                  />
                  {errors.first_name && <span className="text-red-500">{errors.first_name.message}</span>}
                </div>

                <div>
                  <label>Last Name</label>
                  <input
                    type="text"
                    disabled={!isEditing}
                    {...register("last_name", { required: "Last name is required" })}
                    className={`w-full px-3 py-2 rounded-lg border ${!isEditing ? "bg-gray-700 text-gray-400 border-gray-600" : "border-gray-500 text-gray-100"}`}
                  />
                  {errors.last_name && <span className="text-red-500">{errors.last_name.message}</span>}
                </div>

                <div>
                  <label>Email</label>
                  <input
                    type="email"
                    disabled
                    {...register("email")}
                    className="w-full px-3 py-2 rounded-lg bg-gray-800 text-gray-400 border border-gray-600 cursor-not-allowed"
                  />
                </div>
              </div>

              <div className="space-y-6">
                <h3 className="text-lg font-bold text-white border-b border-gray-700 pb-2 uppercase tracking-wide">Contact Details</h3>
                <div>
                  <label>Phone</label>
                  <input type="tel" disabled={!isEditing} {...register("phone_number")} className="w-full px-3 py-2 rounded-lg border border-gray-600 bg-gray-700 text-gray-100" />
                </div>
                <div>
                  <label>Address</label>
                  <input type="text" disabled={!isEditing} {...register("address")} className="w-full px-3 py-2 rounded-lg border border-gray-600 bg-gray-700 text-gray-100" />
                </div>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button type="button" onClick={() => setIsEditing(false)} className="px-4 py-2 rounded-lg border border-gray-600">Cancel</button>
              <button type="submit" disabled={isSubmitting} className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700">Save</button>
            </div>
          </form>
        )}

        {/* Password Change */}
        <div className="mt-8 border-t border-gray-700 pt-6">
          {!isChangingPassword ? (
            <button
              onClick={() => setIsChangingPassword(true)}
              className="flex items-center gap-2 px-4 py-2 border border-gray-600 rounded-lg hover:border-red-500 hover:text-red-500 transition-colors text-sm font-bold uppercase tracking-wide"
            >
              <FiLock size={14} /> Change Password
            </button>
          ) : (
            <form onSubmit={handleSubmit(onSubmitPassword)}>
              {passwordError && <AlertError message={passwordError} onClose={() => setPasswordError("")} />}
              {passwordSuccess && <AlertSuccess message={passwordSuccess} onClose={() => setPasswordSuccess("")} />}

              <div className="space-y-4 mt-4">
                {passwordInput("Current Password", "current_password", showPassword, setShowPassword)}
                {passwordInput("New Password", "new_password", showNewPassword, setShowNewPassword)}
                {passwordInput("Confirm New Password", "confirm_password", showConfirmPassword, setShowConfirmPassword)}
              </div>

              <div className="mt-4 flex justify-end gap-3">
                <button type="button" onClick={() => setIsChangingPassword(false)} className="px-4 py-2 rounded-lg border border-gray-600">Cancel</button>
                <button type="submit" className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700">Change Password</button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfileForm;
