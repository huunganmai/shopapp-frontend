import { Component, OnInit } from '@angular/core';
import { Product } from '../../models/product';
import { CartService } from '../../services/cart.service';
import { ProductService } from '../../services/product.service';
import { OrderService } from '../../services/order.service';
import { environment } from '../../environments/environment';
import { OrderDTO } from '../../dtos/order/order.dto';
import { OrderResponse } from '../../response/order.response';
import { OrderDetail } from '../../models/order.detail';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiResponse } from '../../response/api.response';
import { Order } from '../../models/order';

@Component({
    selector: 'app-order-detail',
    templateUrl: './detail-order.component.html',
    styleUrls: ['detail-order.component.scss']
})
export class DetailOrderComponent implements OnInit {
    orderData: any;
    orderResponse: OrderResponse = {
        id: 0,
        user_id: 0,
        fullname: '',
        phone_number: '',
        email: '',
        address: '',
        note: '',
        order_date: new Date(), // Timestamp
        status: '',
        total_money: 0,
        shipping_method: '',
        shipping_address: '',
        shipping_date: new Date(), // data from order request: null
        payment_method: '',
        order_details: [] // NULL
    };
    constructor(private orderService: OrderService, private route: ActivatedRoute, private router: Router) {
        const navigation = this.router.getCurrentNavigation();
        this.orderData = navigation?.extras.state as { order_data: Order };
    }

    ngOnInit(): void {
        // const navigation = this.router.getCurrentNavigation();
        // const order_data = navigation?.extras.state as { order_data: Order };
        this.getOrderDetails();
    }

    getOrderDetails(): void {
        debugger;

        this.orderResponse.id = this.orderData.order_data.id;
        this.orderResponse.user_id = this.orderData.order_data.user_id;
        this.orderResponse.fullname = this.orderData.order_data.fullname;
        this.orderResponse.phone_number = this.orderData.order_data.phone_number;
        this.orderResponse.email = this.orderData.order_data.email;
        this.orderResponse.address = this.orderData.order_data.address;
        this.orderResponse.note = this.orderData.order_data.note;
        this.orderResponse.status = this.orderData.order_data.status;
        this.orderResponse.total_money = this.orderData.order_data.total_money;
        this.orderResponse.shipping_method = this.orderData.order_data.shipping_method;
        this.orderResponse.shipping_address = this.orderData.order_data.shipping_address;
        this.orderResponse.payment_method = this.orderData.order_data.payment_method;

        // Date from timestamp
        this.orderResponse.order_date = new Date(this.orderData.order_data.order_date);
        this.orderResponse.shipping_date = new Date(this.orderData.order_data.shipping_date);

        // Modified url for thumbnail
        // this.orderResponse.order_details = this.orderData.order_data.order_details;
        // this.orderResponse = this.orderData.order_data;
        // this.orderResponse.order_details.map((item: OrderDetail) => {
        //     item.product.thumbnail = `${environment.apiBaseUrl}/product-images/${item.product.thumbnail}`;
        // });

        // Call API OrderDetails
        const orderId = Number(this.route.snapshot.paramMap.get('id'));
        const orderResponse = this.orderService.getOrderById(orderId).subscribe({
            next: (response: ApiResponse) => {
                debugger;
                // this.orderResponse.order_date = new Date(
                //     response.data.order_date[0],
                //     response.data.order_date[1] - 1,
                //     response.data.order_date[2]
                // );
                // this.orderResponse.shipping_date = new Date(
                //     response.data.shipping_date[0],
                //     response.data.shipping_date[1] - 1,
                //     response.data.shipping_date[2]
                // );

                debugger;
                this.orderResponse.order_details = response.data.map((orderDetail: OrderDetail) => {
                    orderDetail.product.thumbnail = `${environment.apiBaseUrl}/product-images/${orderDetail.product.thumbnail}`;
                    return orderDetail;
                });
            },
            complete: () => {
                debugger;
            },
            error: (error: any) => {
                debugger;
                console.error('Cannot fetch order by Id: ', error);
            }
        });
    }
}

// Data from POST Order

// GET OrderDetail
