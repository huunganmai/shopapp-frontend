import { Component, OnInit } from '@angular/core';
import { OrderService } from '../../services/order.service';
import { environment } from '../../environments/environment';
import { OrderResponse } from '../../response/order.response';
import { OrderDetail } from '../../models/order.detail';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiResponse } from '../../response/api.response';

@Component({
    selector: 'app-order-detail',
    templateUrl: './detail-order.component.html',
    styleUrls: ['detail-order.component.scss']
})
export class DetailOrderComponent implements OnInit {
    orderId: number = 0;
    orderResponse: OrderResponse = {
        id: 0,
        user_id: 0,
        fullname: '',
        phone_number: '',
        email: '',
        address: '',
        note: '',
        order_date: new Date(),
        status: '',
        total_money: 0,
        shipping_method: '',
        shipping_address: '',
        shipping_date: new Date(),
        payment_method: '',
        order_details: []
    };

    constructor(private orderService: OrderService, private route: ActivatedRoute, private router: Router) {}

    ngOnInit(): void {
        this.orderId = Number(this.route.snapshot.paramMap.get('id'));
        this.loadOrder();
    }

    loadOrder(): void {
        // GET /api/v1/orders/{id} — full order header info
        this.orderService.getOrderById(this.orderId).subscribe({
            next: (response: ApiResponse) => {
                const data = response.data;
                this.orderResponse.id = data.id;
                this.orderResponse.user_id = data.user_id;
                this.orderResponse.fullname = data.fullname;
                this.orderResponse.phone_number = data.phone_number;
                this.orderResponse.email = data.email;
                this.orderResponse.address = data.address;
                this.orderResponse.note = data.note;
                this.orderResponse.status = data.status;
                this.orderResponse.total_money = data.total_money;
                this.orderResponse.shipping_method = data.shipping_method;
                this.orderResponse.shipping_address = data.shipping_address;
                this.orderResponse.payment_method = data.payment_method;
                this.orderResponse.order_date = new Date(data.order_date);
                this.orderResponse.shipping_date = new Date(data.shipping_date);

                // GET /api/v1/order-details/order/{id} — line items
                this.loadOrderDetails();
            },
            error: (error: any) => {
                console.error('Cannot fetch order by id: ', error);
            }
        });
    }

    loadOrderDetails(): void {
        this.orderService.getOrderDetailsByOrderId(this.orderId).subscribe({
            next: (response: ApiResponse) => {
                this.orderResponse.order_details = response.data.map((orderDetail: OrderDetail) => {
                    orderDetail.product.thumbnail = `${environment.apiBaseUrl}/product-images/${orderDetail.product.thumbnail}`;
                    return orderDetail;
                });
            },
            error: (error: any) => {
                console.error('Cannot fetch order details by order id: ', error);
            }
        });
    }
}
