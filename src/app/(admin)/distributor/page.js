"use client";
import { useState } from "react";
import { useSession } from 'next-auth/react';
import { useRouter } from "next/navigation";
import DistributorList from "@/app/_components/DistributerList";

const UserFormPage = () => {
  const { data: session } = useSession();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  // This will determine if we're editing or adding
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null); // store _id of distributor being edited

  const [formData, setFormData] = useState({
    name: "",
    mobileNumber: "",
    password: "",
    email: "",
    status: "",
  });

  // Update input values
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Submit form handler
  const SubmitForm = async (e) => {
    e.preventDefault();
    setIsSubmitted(true);

    if (formData.mobileNumber.length !== 10) {
      setError("Mobile Number should be 10 digits");
      setIsSubmitted(false);
      return;
    }

    try {
      const url = isEditing
        ? `/api/distributor/${editId}`
        : "/api/distributor";

      const method = isEditing ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        setIsSubmitted(false);
        setError("");
        setFormData({ name: "", mobileNumber: "", password: "", email: "", status: "" });
        setIsEditing(false);
        setEditId(null);
        window.location.reload();
      } else {
        setError(data.message);
        setIsSubmitted(false);
      }
    } catch (error) {
      setError("Error submitting form");
      setIsSubmitted(false);
    }
  };

  // 👇 This will be passed to DistributorList to prefill the form
  const handleEditClick = (distributor) => {
    setFormData({
      name: distributor.name,
      mobileNumber: distributor.mobileNumber,
      password: "", // leave blank to re-enter new password
      email: distributor.email,
      status: distributor.status || "",
    });
    setIsEditing(true);
    setEditId(distributor._id);
    setError("");
  };

  return (
    <div>
      <div className="grid sm:grid-cols-12 gap-4 m-4 overflow-hidden">
        {/* Form Section */}
        <div className="sm:col-span-9 bg-green-200 p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4 text-start">
            {isEditing ? "Edit Distributor" : "Add Distributor"}
          </h2>

          <form className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your name"
              className="w-full p-2 border border-gray-300 rounded-lg"
            />
            <input
              type="number"
              name="mobileNumber"
              value={formData.mobileNumber}
              onChange={handleChange}
              placeholder="Enter your mobile number"
              className="w-full p-2 border border-gray-300 rounded-lg"
            />
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
               disabled={Boolean(editId)}
               title={editId ? "Password can't be changed in edit mode" : ""}
              placeholder="Enter your password"
              className="w-full p-2 border border-gray-300 rounded-lg"
            />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className="w-full p-2 border border-gray-300 rounded-lg"
            />

            {session?.user?.role === "admin" && (
              <label>Status:
                <select name="status" value={formData.status} onChange={handleChange}
                  className="w-full p-2 border border-gray-300 rounded-lg">
                  <option value="">Select Status</option>
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </label>
            )}
          </form>

          {error && (
            <div className="bg-red-500 p-2 text-white rounded-lg mb-2">
              {error}
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="sm:col-span-3 bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4 text-center">Actions</h2>
          <div className="flex flex-col gap-3">
            <button
              className="w-full p-2 rounded border-2 border-green-500 bg-transparent hover:bg-green-500 hover:text-white"
              onClick={SubmitForm}
              disabled={isSubmitted}
            >
              {isSubmitted ? "Submitting..." : isEditing ? "Update" : "Save"}
            </button>
          </div>
        </div>
      </div>

      {/* Distributor List */}
      <div className="bg-gray-200 p-4 text-left mt-4">
        <DistributorList onEditClick={handleEditClick} />
      </div>
    </div>
  );
};

export default UserFormPage;
