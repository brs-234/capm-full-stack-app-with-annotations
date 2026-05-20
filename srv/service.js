
// IF the file name is different , we can use @impl: 'srv/file.js' 

// module.exports = function (srv) {
//     srv.on('READ', 'Orders', async (req) => {
//         const { Orders } = srv.entities;
//         return await SELECT.from(Orders);
//     }); 
// };

const cds = require('@sap/cds');

module.exports = cds.service.impl(async function () {
    const { Orders } = this.entities;
 
    this.on('READ', Orders, async (req) => {
        
        return await SELECT.from(Orders);
    });

    this.after('READ', Orders, async (data) => {
        // Process the data after reading from the database
        const orderItems = await SELECT.from(this.entities.OrderItems);
      
        return data.map((order, index) => {
            // Add a new property to each order
            const item = orderItems.find(item => item.orderId_ID === order.ID);
            order.totalPrice = item.quantity * order.price;
            return order;
        });
    }); 
}); 
