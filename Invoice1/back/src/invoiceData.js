export const invoiceData = {
    id: "INV-001",
    company: {
        ruc: "1234568526",
        name: "Tech Solution",
        addres: {
            city: "Guayaquil",
            primaryStreet: "AV Machala",
            secondaryStreet: "AV Quito",
            code: "95846"
        },
        customers: {
            id: "1478963528",
            name: "Bryan",
            surname: "Garcia",
            addres: {
                city: "Quito",
                primaryStreet: "Camino1",
                secondaryStreet: "Camino2",
                code: "85523"
            }
        },
        items: [
            {
                id: "1",
                product: {
                    id: 1,
                    name: "Laptop",
                    price: 1200,
                    description: "Laptop Asus",
                    category: {
                        id: 2,
                        name: "Electronic"

                    }
                },
                quantity: 2
            },
            {
                id: "2",
                product: {
                    id: 2,
                    name: "Mouse",
                    price: 25,
                    description: "Wireless mouse",
                    category: {
                        id: 2,
                        name: "Accessory"
                    }
                },
                quantity: 3
            }
        ]
    },

}