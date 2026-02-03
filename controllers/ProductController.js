const Product = require('../models/ProductModel');

const ProductController = {
    index: async (request, response) => {
        try {
            const products = await Product.findAll();

            if (products.length === 0) {
                response.status(204).json({});
            } else {
                response.status(200).json({ data: products });
            }
        } catch (error) {
            response.status(500).json({ msg: "Kesalahan terjadi pada server!" });
            console.log(error);
        }
    },

    show: async (request, response) => {
        const { product_id } = request.params;

        try {
            const product = await Product.findOne({
                where: {
                    product_id: product_id
                }
            });

            if (product === null) {
                response.status(404).json({ msg: "Data tidak ditemukan!" });
            } else {
                response.status(200).json({ data: product });
            }
        } catch (error) {
            response.status(500).json({ msg: "Kesalahan terjadi pada server!" });
            console.log(error);
        }
    },

    store: async (request, response) => {
        const { product_name, product_stok, product_price } = request.body;

        try {
            const product = await Product.create({
                product_name: product_name,
                product_stok: product_stok,
                product_price: product_price
            });

            response.status(201).json({ msg: "Berhasil membuat data product!", data: product });
        } catch (error) {
            response.status(500).json({ msg: "Kesalahan terjadi pada server!" });
            console.log(error);
        }
    },

    update: async (request, response) => {
        const { product_name, product_stok, product_price } = request.body;
        const { product_id } = request.params;

        try {
            await Product.update({
                product_name: product_name,
                product_stok: product_stok,
                product_price: product_price
            }, {
                where: {
                    product_id: product_id
                }
            });

            const product = await Product.findOne({
                where: {
                    product_id: product_id
                }
            });

            response.status(200).json({ msg: "Berhasil memperbarui data product!", data: product });
        } catch (error) {
            response.status(500).json({ msg: "Kesalahan terjadi pada server!" });
            console.log(error);
        }
    },

    destroy: async (request, response) => {
        const { product_id } = request.params;

        try {
            const product = await Product.findOne({
                where: {
                    product_id: product_id
                }
            });

            await Product.destroy({
                where: {
                    product_id: product_id
                }
            });

            response.status(200).json({ msg: "Berhasil menghapus data product!", data: product });
        } catch (error) {
            response.status(500).json({ msg: "Kesalahan terjadi pada server!" });
            console.log(error);
        }
    }
};

module.exports = ProductController;
