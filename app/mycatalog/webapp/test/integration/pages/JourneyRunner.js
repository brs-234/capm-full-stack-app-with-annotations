sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"my/catalog/mycatalog/test/integration/pages/OrdersList",
	"my/catalog/mycatalog/test/integration/pages/OrdersObjectPage",
	"my/catalog/mycatalog/test/integration/pages/OrderItemsObjectPage"
], function (JourneyRunner, OrdersList, OrdersObjectPage, OrderItemsObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('my/catalog/mycatalog') + '/test/flp.html#app-preview',
        pages: {
			onTheOrdersList: OrdersList,
			onTheOrdersObjectPage: OrdersObjectPage,
			onTheOrderItemsObjectPage: OrderItemsObjectPage
        },
        async: true
    });

    return runner;
});

