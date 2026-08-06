import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import {
  getHotelById,
  updateHotel,
} from "../../Api/hotelApi";
import { toast } from "react-toastify";

function EditHotel() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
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

  useEffect(() => {
    fetchHotel();
  }, []);

  const fetchHotel = async () => {
    try {
      setLoading(true);

      const response = await getSingleHotel(id);

      const hotel = response.data;

      setValue("hotelName", hotel.hotelName);
      setValue("city", hotel.city);
      setValue("address", hotel.address);
      setValue("price", hotel.price);
      setValue("category", hotel.category);
      setValue("description", hotel.description);
      setValue("facilities", hotel.facilities);
      setValue("image", hotel.image);
    } catch (error) {
      console.log(error);

      toast.error("Failed to load hotel");
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = async (data) => {
    try {
      setLoading(true);

      await updateHotel(id, data);

      toast.success("Hotel Updated Successfully!");

      navigate("/hotels");
    } catch (error) {
      console.log(error);

      toast.error(
        error?.response?.data?.message ||
          "Failed to Update Hotel"
      );
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="text-center py-20 text-lg font-semibold">
        Loading...
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">
          Edit Hotel
        </h1>

        <p className="text-gray-500 mt-2">
          Update hotel information.
        </p>
      </div>

      <div className="bg-white shadow-lg rounded-xl p-8">
        <form
          autoComplete="off"
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-6"
        >
          <div>
            <label className="block mb-2 font-medium">
              Hotel Name
            </label>

            <input
              type="text"
              className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#A93100] outline-none"
              {...register("hotelName", {
                required: "Hotel name is required",
                minLength: {
                  value: 3,
                  message:
                    "Hotel name must be at least 3 characters",
                },
              })}
            />

            {errors.hotelName && (
              <p className="text-red-500 text-sm mt-1">
                {errors.hotelName.message}
              </p>
            )}
          </div>

          <div>
            <label className="block mb-2 font-medium">
              City
            </label>

            <input
              type="text"
              className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#A93100] outline-none"
              {...register("city", {
                required: "City is required",
              })}
            />

            {errors.city && (
              <p className="text-red-500 text-sm mt-1">
                {errors.city.message}
              </p>
            )}
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Address
            </label>

            <input
              type="text"
              className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#A93100] outline-none"
              {...register("address", {
                required: "Address is required",
              })}
            />

            {errors.address && (
              <p className="text-red-500 text-sm mt-1">
                {errors.address.message}
              </p>
            )}
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Price Per Night
            </label>

            <input
              type="number"
              className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#A93100] outline-none"
              {...register("price", {
                required: "Price is required",
                valueAsNumber: true,
                min: {
                  value: 1,
                  message:
                    "Price must be greater than 0",
                },
              })}
            />

            {errors.price && (
              <p className="text-red-500 text-sm mt-1">
                {errors.price.message}
              </p>
            )}
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Category
            </label>

            <select
              className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#A93100] outline-none"
              {...register("category", {
                required: "Category is required",
              })}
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

          <div>
            <label className="block mb-2 font-medium">
              Description
            </label>

            <textarea
              rows={5}
              className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#A93100] outline-none"
              {...register("description", {
                required:
                  "Description is required",
              })}
            />

            {errors.description && (
              <p className="text-red-500 text-sm mt-1">
                {errors.description.message}
              </p>
            )}
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Facilities
            </label>

            <input
              type="text"
              className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#A93100] outline-none"
              {...register("facilities")}
            />

            <p className="text-xs text-gray-500 mt-1">
              Separate facilities with commas (,)
            </p>
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Hotel Image URL
            </label>

            <input
              type="url"
              className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#A93100] outline-none"
              {...register("image", {
                required:
                  "Image URL is required",
              })}
            />

            {errors.image && (
              <p className="text-red-500 text-sm mt-1">
                {errors.image.message}
              </p>
            )}
          </div>

          <div className="flex gap-4 pt-4">
            <button
              type="submit"
              disabled={loading}
              className="bg-[#A93100] hover:bg-[#8f2900] text-white px-6 py-3 rounded-lg disabled:bg-gray-400"
            >
              {loading
                ? "Updating..."
                : "Update Hotel"}
            </button>

            <Link
              to="/hotels"
              className="border px-6 py-3 rounded-lg hover:bg-gray-100"
            >
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditHotel;