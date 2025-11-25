export interface FormState {
  // image: string;
    image: FileList | null;
    category:string;
    productId:string;
    imageFile:FileList | null;
  description: string;
  imageUrl: string;
  categories: string;
  title: string;
}