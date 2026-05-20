namespace my.catalog;

using { cuid } from '@sap/cds/common';

entity Orders: cuid{
    name: String;
    description: String;
    price: Decimal(10,2);
    Items: Composition of many OrderItems on Items.orderId = $self;

}

entity OrderItems {
    orderId: Association to  Orders;
    key itemId: Integer;
    productName: String;
    quantity: Integer;
    price: Decimal(10,2);
}
