import { Invoice } from "../model/Invoice";

export const invoiceData: Invoice = {
    id: "001",
    company: {
        ruc: "1025489657",
        nombre: "Pepito S.A",
        direccion: {
            city: "Guayaquil",
            principalStreet: "Ernesto Reinoso",
            secondaryStreet: "Elvira Perez",
            code: "12568",
        },
    },
    customers: {
        id: "0954841441",
        name: "Edison",
        surname: "Jacome",
        address: {
            city: "Marcelino Maridueña",
            principalStreet: "Calle1",
            secondaryStreet: "Calle2",
            code: "25865",
        },
    },
    item: [
        {
            id: 100,
            product: {
                id: 500,
                name: "Papitas",
                price: 0.40,
                description: "Papitas saladas",
                category: {
                    id: 105,
                    name: "Snacks",
                }
            },

            quantity: 50,
        },
        {
            id: 1001,
            product: {
                id: 501,
                name: "Huevito Kinder",
                price: 1.10,
                description: "Huevito con sorpresa",
                category: {
                    id: 106,
                    name: "Juegos",
                }
            },

            quantity: 10,
        },
        {
            id: 102,
            product: {
                id: 502,
                name: "Doritos",
                price: 0.50,
                description: "Sabor a queso",
                category: {
                    id: 105,
                    name: "Snacks",
                }
            },

            quantity: 15,
        }
    ],
}