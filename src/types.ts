export interface Image {
  id: string;
  urls: {
    regular: string;
    [key: string]: string;
  };
  alt_description: string;
  user: {
    name: string;
  };
  likes: number;
  imageUrl?: string; // for backward compatibility if needed
}
