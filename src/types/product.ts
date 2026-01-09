// src/types/product.ts

export interface Product {
  id: string;          // server se number aata hai, hum string me convert karenge
  slug: string;
  title: string;
  price: number;
  fake_price?: number;
  sale_tag?: string;
  image_urls?: string[];
}
