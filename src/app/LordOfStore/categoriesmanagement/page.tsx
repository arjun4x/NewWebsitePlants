'use client';
import React, { useState } from 'react';
import AdminSidePanelLinks from '@/app/components/AdminSidePanelLinks/AdminSidePanelLinks';
import Image from 'next/image';
import { useForm } from 'react-hook-form';
// import {CategoryFormType} from '../../Types/Common.types'
import FormInput from '@/app/components/SubComponents/FormInputs';
import { zodResolver } from "@hookform/resolvers/zod";
import {categorySchema} from  "@/app/components/FormValidationutils/formValidations"
import { z } from "zod";
import ButtonModule from '@/app/components/SubComponents/ButtonModule'

const CategoryPage = () => {

  const [activeTab, setActiveTab] = useState<'upload' | 'url'>('upload');
  const [preview, setPreview] = useState<string | null>(null);
  const [image, setImage] = useState<File | string>('');

type CategoryFormType = z.infer<typeof categorySchema>;

  const {
    // register,
    handleSubmit,
    control,
    watch,
    // formState: { errors },
    reset,
  } = useForm<CategoryFormType>({ resolver: zodResolver(categorySchema),
 defaultValues: {
    categoryName: "",
    categoryDescription: "",
    imageUrl: "", // no validation at render
  },

  });

  const onSubmit = async (data: CategoryFormType) => {
    try {
      console.log("fdsafsdf");
      let res;

      if (activeTab === 'upload' && image) {
        const formData = new FormData();
        formData.append('categoryName', data.categoryName);
        formData.append('imageFile', image);

        res = await fetch('/api/addCategory', {
          method: 'POST',
          body: formData,
        });
      } else if (activeTab === 'url' && data.imageUrl) {
        res = await fetch('/api/addCategory', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        });
      } else {
        throw new Error('Please upload an image or provide an image URL.');
      }

      const result = await res.json();
      console.log('Category Created:', result);
      reset();
      setPreview(null);
      setImage('');
    } catch (error) {
      console.error(error);
    }
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handlePreviewUrl = () => {
    const url = watch('imageUrl');
    if (url) setPreview(url);
  };

  return (
    <div className="flex h-screen">
      <AdminSidePanelLinks />
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">Add Product Category</h1>

        <form onSubmit={handleSubmit(onSubmit)} className="bg-white p-6 rounded-xl shadow space-y-6">
       
          <FormInput
          name='categoryName'
          label='Category Name'
          placeholder="e.g. Electronics, Fashion, Grocery"
          control={control}
          labelStyle = 'block font-medium text-gray-700 mb-2'
          inputStyle = 'w-full px-4 py-2 border rounded-lg'
          />

           <FormInput
          name='categoryDescription'
          label='category Description'
          placeholder="https://example.com/image.jpg"
          control={control}
          labelStyle = "block font-medium text-gray-700 mb-2"
          inputStyle = "w-full px-4 py-2 border rounded-lg"
          />


          <div>
            <label className="block font-medium text-gray-700 mb-2">Category Image</label>
            <div className="flex border-b space-x-4">
           

                <ButtonModule
                onClick={() => setActiveTab('upload')}
                buttonStyle={`py-2 px-4 border-b-2 ${
                  activeTab === 'upload' ? 'border-indigo-500 text-indigo-600' : 'text-gray-500'
                }`}
                label={'Upload'}
                />
                <ButtonModule
                onClick={() => setActiveTab('url')}
                buttonStyle={`py-2 px-4 border-b-2 ${
                  activeTab === 'url' ? 'border-indigo-500 text-indigo-600' : 'text-gray-500'
                }`}
                label={' URL'}
                />
             
            </div>

            {/* Upload Image */}
            {activeTab === 'upload' && (
              <div className="mt-4">
                <input type="file" accept="image/*" onChange={handleImageChange} required={true} />
              </div>
            )}

            {/* URL */}
            {activeTab === 'url' && (
              <div className="mt-4 flex space-x-4">
                <FormInput
            name='imageUrl'
          placeholder="https://example.com/image.jpg"
          control={control}
          inputStyle = "w-full px-4 py-2 border rounded-lg"
                />
                {/* <button type="button" onClick={handlePreviewUrl}>
                  Preview
                </button> */}
                <ButtonModule
                onClick={handlePreviewUrl}
                buttonStyle={""}
                type='button'
                label={'Preview'}
                />
              </div>
            )}
          </div>

          {/* Image Preview */}
          {preview && (
            <div className="mt-4">
              <Image src={preview} alt="Preview" width={200} height={200} className="object-contain rounded" unoptimized />
            </div>
          )}
           <ButtonModule
                // onClick={''}
                buttonStyle={"w-full py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"}
                type='submit'
                label={'Add Category'}
                />
        </form>
      </div>
    </div>
  );
};

export default CategoryPage;
