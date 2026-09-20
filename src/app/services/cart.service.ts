import { Injectable } from '@angular/core';
import { UserService } from './user.service';

@Injectable({
    providedIn: 'root'
})
export class CartService {
    private cart: Map<number, number> = new Map<number, number>();
    constructor(private userService: UserService) {
        const storedCart = localStorage.getItem(this.getCartKey());
        if (storedCart) {
            this.cart = new Map(JSON.parse(storedCart));
        }
    }

    private getCartKey(): string {
        const userResponse = this.userService.getUserResponseFromStorage();

        return `cart_${userResponse?.id}`;
    }

    private refreshCart() {
        const storedCart = localStorage.getItem(this.getCartKey());
        if (storedCart) {
            this.cart = new Map(JSON.parse(storedCart));
        } else {
            this.cart = new Map<number, number>();
        }
    }

    addToCart(productId: number, quantity: number = 1) {
        debugger;
        if (this.cart.has(productId)) {
            this.cart.set(productId, this.cart.get(productId)! + quantity);
        } else {
            this.cart.set(productId, quantity);
        }

        this.saveCartToLocalStorage();
    }

    saveCartToLocalStorage(): void {
        debugger;
        localStorage.setItem(this.getCartKey(), JSON.stringify(Array.from(this.cart.entries())));
    }

    getCart(): Map<number, number> {
        return this.cart;
    }

    setCart(cart: Map<number, number>) {
        this.cart = cart ?? new Map<number, number>();
        this.saveCartToLocalStorage();
    }

    clearCart(): void {
        this.cart.clear();
        this.saveCartToLocalStorage();
    }
}
