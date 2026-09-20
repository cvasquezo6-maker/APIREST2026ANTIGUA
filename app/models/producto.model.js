// Utilizamos module.exports para exportar el modelo
module.exports = (sequelize, Sequelize) => {

    // Definimos la tabla "producto"
    const Producto = sequelize.define("producto", {

        nombre: {
            type: Sequelize.STRING,
            allowNull: false
        },

        precio: {
            type: Sequelize.DECIMAL(10,2),
            allowNull: false
        },
        costo: {
            type: Sequelize.DECIMAL(10,2),
            allowNull: false
        },

        stock: {
            type: Sequelize.INTEGER,
            allowNull: false
        },
        ingreso: {
            type: Sequelize.INTEGER,
            allowNull: false
        },

        status: {
            type: Sequelize.STRING,
            allowNull: false
        }

    });

    return Producto;
};
