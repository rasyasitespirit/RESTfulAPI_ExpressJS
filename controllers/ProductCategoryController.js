const ProductCategory = require('../models/ProductCategoryModel');

const ProductCategoryController = {
    index: async (request, response) => {
        try {
            const categories = await ProductCategory.findAll();

            if (categories.length === 0) {
                response.status(204).json({});
            } else {
                response.status(200).json({ data: categories });
            }
        } catch (error) {
            response.status(500).json({ msg: "Kesalahan terjadi pada server!" });
            console.log(error);
        }
    },

    show: async (request, response) => {
        const { category_id } = request.params;

        try {
            const category = await ProductCategory.findOne({
                where: {
                    category_id: category_id
                }
            });

            if (category === null) {
                response.status(404).json({ msg: "Data tidak ditemukan!" });
            } else {
                response.status(200).json({ data: category });
            }
        } catch (error) {
            response.status(500).json({ msg: "Kesalahan terjadi pada server!" });
            console.log(error);
        }
    },

    store: async (request, response) => {
        const { category_name, category_description } = request.body;

        try {
            const category = await ProductCategory.create({
                category_name: category_name,
                category_description: category_description
            });

            response.status(201).json({ msg: "Berhasil membuat data category!", data: category });
        } catch (error) {
            response.status(500).json({ msg: "Kesalahan terjadi pada server!" });
            console.log(error);
        }
    },

    update: async (request, response) => {
        const { category_name, category_description } = request.body;
        const { category_id } = request.params;

        try {
            await ProductCategory.update({
                category_name: category_name,
                category_description: category_description
            }, {
                where: {
                    category_id: category_id
                }
            });

            const category = await ProductCategory.findOne({
                where: {
                    category_id: category_id
                }
            });

            response.status(200).json({ msg: "Berhasil memperbarui data category!", data: category });
        } catch (error) {
            response.status(500).json({ msg: "Kesalahan terjadi pada server!" });
            console.log(error);
        }
    },

    destroy: async (request, response) => {
        const { category_id } = request.params;

        try {
            const category = await ProductCategory.findOne({
                where: {
                    category_id: category_id
                }
            });

            await ProductCategory.destroy({
                where: {
                    category_id: category_id
                }
            });

            response.status(200).json({ msg: "Berhasil menghapus data category!", data: category });
        } catch (error) {
            response.status(500).json({ msg: "Kesalahan terjadi pada server!" });
            console.log(error);
        }
    }
};

module.exports = ProductCategoryController;
