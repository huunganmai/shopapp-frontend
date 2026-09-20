import { Product } from './product';
import { Order } from './order';
export interface OrderDetail {
    id: number;
    color?: string;
    // thumbnail: string;
    order: Order;
    product: Product;
    price: number;
    number_of_products: number;
    total_money: number;
}
