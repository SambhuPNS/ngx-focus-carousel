export interface CarouselItem {
  // Optional basics for default mode
  title?: string;
  img?: string;
  
  // Allow any other custom data (videos, descriptions, ids)
  [key: string]: any; 
}
