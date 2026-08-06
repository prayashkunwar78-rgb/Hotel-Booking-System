import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { createHotel } from "../../Api/hotelApi";
import { toast } from "react-toastify";

function AddHotel() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const {
  register,
  handleSubmit,
  reset,
  formState: { errors },
} = useForm({
  defaultValues: {
    hotelName: "",
    city: "",
    address: "",
    price: "",
    category: "",
    description: "",
    facilities: "",
    image: "",
  },
});

  const onSubmit = async (data) => {
    try {
      setLoading(true);

      const response = await createHotel(data);

      console.log(response.data);

      toast.success("Hotel Added Successfully!");

      reset();

      navigate("/hotels");
    } catch (error) {
      console.error("Create Hotel Error:", error);

      toast.error(
  error?.response?.data?.message ||
    "Failed to Add Hotel"
    );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      {/* Heading */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">
          Add New Hotel
        </h1>

        <p className="text-gray-500 mt-2">
          Fill in the hotel information below.
        </p>
      </div>

      {/* Form Card */}
      <div className="bg-white shadow-lg rounded-xl p-8">
        <form
          autoComplete="off"
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-6"
        >
          {/* Hotel Name */}
          <div>
            <label className="block mb-2 font-medium text-gray-700">
              Hotel Name
            </label>

            <input
              type="text"
              placeholder="Enter hotel name"
              {...register("hotelName", {
              required: "Hotel name is required",
              minLength: {
              value: 3,
              message: "Hotel name must be at least 3 characters",
              },
              maxLength: {
              value: 100,
             message: "Hotel name cannot exceed 100 characters",
             },
            })}
              className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#A93100] outline-none"
            />

            {errors.hotelName && (
              <p className="text-red-500 text-sm mt-1">
                {errors.hotelName.message}
              </p>
            )}
          </div>

          {/* City */}
          <div>
            <label className="block mb-2 font-medium text-gray-700">
              City
            </label>

            <input
              type="text"
              placeholder="Enter city"
              {...register("city", {
              required: "City is required",
              minLength: {
              value: 2,
             message: "City name must be at least 2 characters",
             },
             })}
              className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#A93100] outline-none"
            />

            {errors.city && (
              <p className="text-red-500 text-sm mt-1">
                {errors.city.message}
              </p>
            )}
          </div>

          {/* Address */}
          <div>
            <label className="block mb-2 font-medium text-gray-700">
              Address
            </label>

            <input
              type="text"
              placeholder="Enter address"
              {...register("address", {
              required: "Address is required",
              minLength: {
              value: 5,
              message: "Address must be at least 5 characters",
              },
              })}
              className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#A93100] outline-none"
            />

            {errors.address && (
              <p className="text-red-500 text-sm mt-1">
                {errors.address.message}
              </p>
            )}
          </div>

          {/* Price */}
          <div>
            <label className="block mb-2 font-medium text-gray-700">
              Price Per Night
            </label>

            <input
              type="number"
              placeholder="Enter price"
              {...register("price", {
               required: "Price is required",
               valueAsNumber: true,
               min: {
                  value: 1,
                   message: "Price must be greater than 0",
                },
            })}
              className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#A93100] outline-none"
            />

            {errors.price && (
              <p className="text-red-500 text-sm mt-1">
                {errors.price.message}
              </p>
            )}
          </div>

          {/* Category */}
          <div>
            <label className="block mb-2 font-medium text-gray-700">
              Category
            </label>

            <select
              {...register("category", {
                required: "Category is required",
              })}
              className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#A93100] outline-none"
            >
              <option value="">Select Category</option>
              <option value="Budget">Budget</option>
              <option value="Standard">Standard</option>
              <option value="Luxury">Luxury</option>
              <option value="Resort">Resort</option>
            </select>

            {errors.category && (
              <p className="text-red-500 text-sm mt-1">
                {errors.category.message}
              </p>
            )}
          </div>

          {/* Description */}
          <div>
            <label className="block mb-2 font-medium text-gray-700">
              Description
            </label>

            <textarea
              rows="5"
              placeholder="Enter hotel description"
             {...register("description", {
             required: "Description is required",
             minLength: {
             value: 20,
             message: "Description should be at least 20 characters",
             },
             })}
              className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#A93100] outline-none"
            ></textarea>

            {errors.description && (
              <p className="text-red-500 text-sm mt-1">
                {errors.description.message}
              </p>
            )}
          </div>

          {/* Facilities */}
          <div>
            <label className="block mb-2 font-medium text-gray-700">
              Facilities
            </label>

            <input
              type="text"
              placeholder="WiFi, Parking, Swimming Pool..."
              {...register("facilities", {
              required: "Facilities are required",
              })}
              className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#A93100] outline-none"
            /> 
            
            <p className="text-xs text-gray-500 mt-1">
             Separate facilities using commas (,)
             </p>
             {errors.facilities && (
           <p className="text-red-500 text-sm mt-1">
            {errors.facilities.message}
           </p>
            )}
          </div>

          {/* Image URL */}
          <div>
            <label className="block mb-2 font-medium text-gray-700">
              Hotel Image URL
            </label>

            <input
              type="url"
              placeholder="Enter image URL"
              {...register("image", {
              required: "Image URL is required",
              pattern: {
              value: /^https?:\/\/.+/i,
              message: "Please enter a valid image URL",
              },
             })}
              className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#A93100] outline-none"
            />
            {errors.image && (
            <p className="text-red-500 text-sm mt-1">
            {errors.image.message}
            </p>
             )}
          </div>

          {/* Buttons */}
          <div className="flex gap-4 pt-4">
            <button
              type="submit"
              disabled={loading}
              className="bg-[#A93100] hover:bg-[#8f2900] text-white px-6 py-3 rounded-lg transition disabled:bg-gray-400"
            >
              {loading ? "Saving Hotel..." : "Save Hotel"}
            </button>

            <Link
              to="/hotels"
              className="border border-gray-300 px-6 py-3 rounded-lg hover:bg-gray-100 transition"
            >
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddHotel;