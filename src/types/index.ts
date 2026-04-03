export interface IPaginatedResponse<T> {
    count: number;
    next: string | null;
    previous: string | null;
    results: T[];
}




export interface IBanner {
    id: number;
    title: string;
    description: string;
    background_image: string;
    background_image_url: string;
    is_active: boolean;
    order: number;
    created_at: string
}

export interface IBrands {
    id: number;
    name: string;
    image: string;
    image_url: string;
    is_active: true;
    order: number
}

export interface ICategories {
    id: number;
    name: string;
    slug: string
}

export interface ICollections {
    id: number;
    title: string;
    description: string;
    background_image: string;
    background_image_url: string;
    button_text: string;
    is_active: boolean;
    order: number;
    created_at: string
}


export interface IFooter{
    id: number;
    about_title: string;
    about_description: string;
  category_title: string;
 categories: ICategories[];
  newsletter_title: string;
  newsletter_description: string;
  is_active: boolean;
  
}
export interface IProduct {
    id: number;
    category: ICategories[]; 
    title: string;
    description: string;
    price: number;
    image: string;
    image_url: string;
    is_active: boolean;
    created_at: string;
    updated_at: string;
}