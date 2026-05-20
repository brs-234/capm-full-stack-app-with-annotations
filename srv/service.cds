using my.catalog as catalog from '../db/schema';

extend catalog.Orders with {
    totalPrice: Decimal(10,2);
}

service CatalogService {
    entity Orders as projection on catalog.Orders;
}