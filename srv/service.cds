using my.catalog as catalog from '../db/schema';


service CatalogService {
    entity Orders as projection on catalog.Orders;
}