'use client'
import React ,{useEffect, useState} from 'react'
import AdminSidePanelLinks from '@/app/components/AdminSidePanelLinks/AdminSidePanelLinks'
import {FormState} from '../../Types/ProductAdd.types';
import Image from 'next/image';
import { useForm } from 'react-hook-form';
// import {api} from '../../utils/api'; 

const Page = () => {


  const [formState,setFormState] = useState<FormState>({
    image:null,
    category:'',
    productId:'',
    imageFile: null,
    description:'',
    imageUrl:'',
    categories:'',
    title:'',
  })


  // const [image,setImage]= useState<FileList | null>(null);  
    const [image, setImage] = useState<File | string>('');
  const [preview, setPreview] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"upload" | "url">("upload");

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
    reset,
  } = useForm<FormState>();

  const onSubmit = async (data:FormState) => {
  try {
    console.log(image, formState);
    debugger;

    // Define payload type
    type PayloadType = {
      imageFile?: File | string;
      productId: string;
      category: string;
      title: string;
      description: string;
      imageUrl?: string;
    };

    let res;
 
    if (activeTab === "upload" && image) {
  const formData = new FormData();
  formData.append("productId", data.productId);
  formData.append("category", data.category);
  formData.append("title", data.title);
  formData.append("description", data.description);
  formData.append("imageFile", image); // only once!

console.log("qqqqqqqqqqqqqqqqqqqq",formData);

  res = await fetch("/api/homeCurosel", {
    method: "POST",
    body: formData,
  });
}

    // Case 2: Image URL instead of file
    else if (activeTab === "url" && data.imageUrl) {
      const payload: PayloadType = {
        productId: data.productId,
        category: data.category,
        title: data.title,
        description: data.description,
        imageUrl: data.imageUrl,
      };

      res = await fetch("/api/homeCurosel", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    } 
    // Case 3: No image or missing field
    else {
      throw new Error("Please upload an image or provide an image URL.");
    }

    // Parse API response
    const result = await res.json();
    reset();
    setFormState({
    image:null,
    category:'',
    productId:'',
    imageFile: null,
    description:'',
    imageUrl:'',
    categories:'',
    title:'',
  })
    console.log("Server Response:", result);
  } catch (error) {
    console.error("Submit Error:", error);
  }
  };




  

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    
    const file = e.target.files?.[0];
    if (file) {
      setImage(file)
      setPreview(URL.createObjectURL(file));
      setFormState((prev)=>({ ...prev,
        image : e.target.files
      }))
      // setImage(e.target.files[0])
      // setValue("imageFile", e.target.files);
    }
  };

  const handlePreviewUrl = () => {
    const url = watch("imageUrl");
    if (url) setPreview(url);
  };



  

  return (
<div>
  <meta charSet="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Admin Dashboard - Carousel Management</title>
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
  <div className="flex h-screen">
  <AdminSidePanelLinks/>
  <div className="container mx-auto px-4 py-8">
    
    {/* Header */}
    <div className="flex justify-between items-center mb-8">
      <h1 className="text-3xl font-bold text-gray-800">Admin Dashboard</h1>
      <div className="flex items-center space-x-4">
        <span className="text-gray-600">Welcome, Admin</span>
        <div className="w-10 h-10 bg-indigo-500 rounded-full flex items-center justify-center text-white">
          <i className="fas fa-user" />
        </div>
      </div>
    </div>
    {/* Main Content */}
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Left Column - Add Carousel Item Form */}
      <div className="lg:col-span-2">
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-6">Add Carousel Item</h2>

    <form id="carouselForm" onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Image Source Selection */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">Image Source</label>
        <div className="flex border-b border-gray-200">
          <button
            type="button"
            onClick={() => setActiveTab("upload")}
            className={`py-2 px-4 font-medium text-sm border-b-2 ${
              activeTab === "upload"
                ? "border-indigo-500 text-indigo-600"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            <i className="fas fa-upload mr-2" />
            Upload Image
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("url")}
            className={`py-2 px-4 font-medium text-sm border-b-2 ${
              activeTab === "url"
                ? "border-indigo-500 text-indigo-600"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            <i className="fas fa-link mr-2" />
            Image URL
          </button>
        </div>

        {/* Upload Image Section */}
        {activeTab === "upload" && (
          <div className="mt-4">
            <div
              className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center cursor-pointer hover:border-indigo-500 hover:bg-indigo-50"
            >
              <i className="fas fa-cloud-upload-alt text-4xl text-gray-400 mb-3" />
              <p className="text-gray-600 mb-2">Drag & drop your image here</p>
              <p className="text-sm text-gray-500 mb-4">or</p>
              <label
                htmlFor="imageUpload"
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 cursor-pointer"
              >
                Browse Files
              </label>
              <input
                type="file"
                id="imageUpload"
                accept="image/*"
                className="hidden"
                {...register("imageFile", {
                  required: activeTab === "upload" ? "Please upload an image" : false,
                })}
                onChange={handleImageChange}
              />
              {errors.imageFile && (
                <p className="text-red-500 text-sm mt-2">{errors.imageFile.message}</p>
              )}
            </div>
          </div>
        )}

        {/* Image URL Section */}
        {activeTab === "url" && (
          <div className="mt-4">
            <div className="flex space-x-4">
              <input
                type="text"
                placeholder="Enter image URL"
                {...register("imageUrl", {
                  required: activeTab === "url" ? "Please enter an image URL" : false,
                  pattern: {
                    value: /^https?:\/\/.+/,
                    message: "Enter a valid URL",
                  },
                })}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
              />
              <button
                type="button"
                onClick={handlePreviewUrl}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
              >
                Preview
              </button>
            </div>
            {errors.imageUrl && (
              <p className="text-red-500 text-sm mt-2">{errors.imageUrl.message}</p>
            )}
          </div>
        )}

        {/* Image Preview */}
        {preview && (
          <div className="mt-4">
            <p className="text-sm text-gray-500 mb-2">Image Preview:</p>
            <div className="border border-gray-300 rounded-lg p-2 bg-gray-50">
              <Image
                src={preview}
                alt="Preview"
                width={200}
                height={200}
                className="max-h-40 mx-auto rounded-lg object-contain"
                unoptimized
              />
            </div>
          </div>
        )}
      </div>

      {/* Redirect Link */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">Product Id</label>
        <input
          // type="url"
          placeholder="product Id"
          {...register("productId", {
            required: "Redirect link is required",
            // pattern: {
            //   value: /^https?:\/\/.+/,
            //   message: "Enter a valid URL",
            // },
          })}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
        />
        {errors.productId && (
          <p className="text-red-500 text-sm mt-2">{errors.productId.message}</p>
        )}
      </div>

      {/* Category */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {["featured", "new", "sale", "trending"].map((category) => (
            <div key={category}>
              <input
                type="radio"
                id={category}
                value={category}
                {...register("category", { required: "Please select a category" })}
                className="hidden peer"
              />
              <label
                htmlFor={category}
                className="flex flex-col items-center justify-center p-3 border-2 border-gray-200 rounded-lg cursor-pointer peer-checked:border-indigo-500 peer-checked:bg-indigo-50"
              >
                <i
                  className={`fas ${
                    category === "featured"
                      ? "fa-star text-yellow-500"
                      : category === "new"
                      ? "fa-certificate text-green-500"
                      : category === "sale"
                      ? "fa-tag text-red-500"
                      : "fa-chart-line text-purple-500"
                  } mb-1`}
                />
                <span className="text-sm font-medium capitalize">{category}</span>
              </label>
            </div>
          ))}
        </div>
        {errors.category && (
          <p className="text-red-500 text-sm mt-2">{errors.category.message}</p>
        )}
      </div>

      {/* Title and Description */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
          <input
            type="text"
            placeholder="Enter title"
            {...register("title", { required: "Title is required" })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
          />
          {errors.title && (
            <p className="text-red-500 text-sm mt-2">{errors.title.message}</p>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
          <textarea
            rows={2}
            placeholder="Enter description"
            {...register("description", { required: "Description is required" })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
          />
          {errors.description && (
            <p className="text-red-500 text-sm mt-2">{errors.description.message}</p>
          )}
        </div>
      </div>

      {/* Submit Button */}
      <div className="flex justify-end">
        <button
          type="submit"
          className="px-6 py-2 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 flex items-center"
        >
          <i className="fas fa-plus mr-2" />
          Add to Carousel
        </button>
      </div>
    </form>
 
        </div>
      </div>
      {/* Right Column - Current Carousel Items */}
      <div className="lg:col-span-1">
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-6">Current Carousel Items</h2>
          <div className="space-y-4" id="carouselItemsList">
            {/* Items will be added here dynamically */}
            <div className="text-center py-8 text-gray-500" id="emptyState">
              <i className="fas fa-images text-4xl mb-3" />
              <p>No carousel items yet</p>
              <p className="text-sm">Add your first item using the form</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  </div>
</div>

  )
}

export default Page  
