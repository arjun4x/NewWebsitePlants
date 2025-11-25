// import { Control, Controller,FieldValues  } from "react-hook-form";

// interface FormValues {
//   categoryName: string;
//   categoryDescription:string;
//   imageUrl:string;
// }

// // interface FormInputProps<T extends FieldValues> {
// //   // name: keyof FormValues;
// //     name: keyof T;
// //   label?: string;
// //   type?: string;
// //   imageUrl?:'string';
// //   inputStyle?:string;
// //   labelStyle?:string;
// //   placeholder?:string;
// //   control: Control<T>;
// // }
// interface FormInputProps<T extends FieldValues> {
//   name: keyof T;
//   label?: string;
//   type?: string;
//   placeholder?: string;
//   control: Control<T>;
//   inputStyle?: string;
//   labelStyle?: string;
//   imageUrl?: string; // Optional, correct format
// }


// const FormInput: React.FC<FormInputProps> = ({ name, label, type = "text", control , labelStyle ,inputStyle,placeholder}) => {
//   return (
//     <Controller
//       name={name}
//       control={control}
      
//       render={({ field, fieldState: { error } }) => (
//         <div>
//          {label != ''  && <label className={labelStyle} >{label}</label>}
//           <input  placeholder={placeholder} className={inputStyle} {...field} type={type} />
//           {error && <p style={{ color: "red" }}>{error.message}</p>}
//         </div>
//       )}
//     />
//   );
// };

// export default FormInput

import { Control, Controller, FieldValues,Path  } from "react-hook-form";

// Generic Type Props
interface FormInputProps<T extends FieldValues> {
   name: Path<T>; 
  label?: string;
  type?: string;
  placeholder?: string;
  control: Control<T>;
  inputStyle?: string;
  labelStyle?: string;
}

// Component using generics correctly
const FormInput = <T extends FieldValues>({
  name,
  label,
  type = "text",
  control,
  labelStyle = "block font-medium text-gray-700 mb-2",
  inputStyle = "w-full px-4 py-2 border rounded-lg",
  placeholder,
  accept,
}: FormInputProps<T>) => {
  return (
    <Controller
      name={name} // Required due to Controller expecting a string
      control={control}
      render={({ field, fieldState: { error } }) => (
        <div>
          {label && <label className={labelStyle}>{label}</label>}
          <input
            {...field}
            type={type}
            placeholder={placeholder}
            className={inputStyle}
          />
          {error && <p className="text-red-500 text-sm mt-1">{error.message}</p>}
        </div>
      )}
    />
  );
};

export default FormInput;
