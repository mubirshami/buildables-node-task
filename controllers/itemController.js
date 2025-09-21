const Item = require('../models/Item');

const getAllItems = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const filter = {};
    if (req.query.category) {
      filter.category = req.query.category;
    }
    if (req.query.inStock !== undefined) {
      filter.inStock = req.query.inStock === 'true';
    }
    if (req.query.minPrice) {
      filter.price = { $gte: parseFloat(req.query.minPrice) };
    }
    if (req.query.maxPrice) {
      filter.price = { ...filter.price, $lte: parseFloat(req.query.maxPrice) };
    }
    if (req.query.search) {
      filter.$text = { $search: req.query.search };
    }

    let sort = { createdAt: -1 };
    if (req.query.sortBy) {
      const sortField = req.query.sortBy;
      const sortOrder = req.query.sortOrder === 'asc' ? 1 : -1;
      sort = { [sortField]: sortOrder };
    }

    const items = await Item.find(filter)
      .populate('createdBy', 'name email')
      .sort(sort)
      .skip(skip)
      .limit(limit);

    const total = await Item.countDocuments(filter);

    res.status(200).json({
      status: 'success',
      data: {
        items,
        pagination: {
          currentPage: page,
          totalPages: Math.ceil(total / limit),
          totalItems: total,
          hasNextPage: page < Math.ceil(total / limit),
          hasPrevPage: page > 1
        }
      }
    });
  } catch (error) {
    console.error('Get all items error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to get items',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

const getItemById = async (req, res) => {
  try {
    const item = await Item.findById(req.params.id)
      .populate('createdBy', 'name email');
    
    if (!item) {
      return res.status(404).json({
        status: 'error',
        message: 'Item not found'
      });
    }

    res.status(200).json({
      status: 'success',
      data: {
        item
      }
    });
  } catch (error) {
    console.error('Get item by ID error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to get item',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

const createItem = async (req, res) => {
  try {
    const itemData = {
      ...req.body,
      createdBy: req.user._id
    };

    const item = new Item(itemData);
    await item.save();

    await item.populate('createdBy', 'name email');

    res.status(201).json({
      status: 'success',
      message: 'Item created successfully',
      data: {
        item
      }
    });
  } catch (error) {
    console.error('Create item error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to create item',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

const updateItem = async (req, res) => {
  try {
    const itemId = req.params.id;
    const userId = req.user._id;
    const userRole = req.user.role;

    const item = await Item.findById(itemId);
    if (!item) {
      return res.status(404).json({
        status: 'error',
        message: 'Item not found'
      });
    }

    if (item.createdBy.toString() !== userId.toString() && userRole !== 'admin') {
      return res.status(403).json({
        status: 'error',
        message: 'You can only update your own items'
      });
    }

    const updatedItem = await Item.findByIdAndUpdate(
      itemId,
      req.body,
      { new: true, runValidators: true }
    ).populate('createdBy', 'name email');

    res.status(200).json({
      status: 'success',
      message: 'Item updated successfully',
      data: {
        item: updatedItem
      }
    });
  } catch (error) {
    console.error('Update item error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to update item',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

const deleteItem = async (req, res) => {
  try {
    const itemId = req.params.id;
    const userId = req.user._id;
    const userRole = req.user.role;

    const item = await Item.findById(itemId);
    if (!item) {
      return res.status(404).json({
        status: 'error',
        message: 'Item not found'
      });
    }

    if (item.createdBy.toString() !== userId.toString() && userRole !== 'admin') {
      return res.status(403).json({
        status: 'error',
        message: 'You can only delete your own items'
      });
    }

    await Item.findByIdAndDelete(itemId);

    res.status(200).json({
      status: 'success',
      message: 'Item deleted successfully'
    });
  } catch (error) {
    console.error('Delete item error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to delete item',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

const getItemsByCategory = async (req, res) => {
  try {
    const { category } = req.params;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const items = await Item.findByCategory(category)
      .populate('createdBy', 'name email')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Item.countDocuments({ category, inStock: true });

    res.status(200).json({
      status: 'success',
      data: {
        items,
        category,
        pagination: {
          currentPage: page,
          totalPages: Math.ceil(total / limit),
          totalItems: total,
          hasNextPage: page < Math.ceil(total / limit),
          hasPrevPage: page > 1
        }
      }
    });
  } catch (error) {
    console.error('Get items by category error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to get items by category',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

const searchItems = async (req, res) => {
  try {
    const { q } = req.query;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    if (!q) {
      return res.status(400).json({
        status: 'error',
        message: 'Search query is required'
      });
    }

    const items = await Item.searchItems(q)
      .populate('createdBy', 'name email')
      .skip(skip)
      .limit(limit);

    const total = await Item.countDocuments({
      $text: { $search: q },
      inStock: true
    });

    res.status(200).json({
      status: 'success',
      data: {
        items,
        query: q,
        pagination: {
          currentPage: page,
          totalPages: Math.ceil(total / limit),
          totalItems: total,
          hasNextPage: page < Math.ceil(total / limit),
          hasPrevPage: page > 1
        }
      }
    });
  } catch (error) {
    console.error('Search items error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to search items',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

const getUserItems = async (req, res) => {
  try {
    const userId = req.user._id;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const items = await Item.find({ createdBy: userId })
      .populate('createdBy', 'name email')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Item.countDocuments({ createdBy: userId });

    res.status(200).json({
      status: 'success',
      data: {
        items,
        pagination: {
          currentPage: page,
          totalPages: Math.ceil(total / limit),
          totalItems: total,
          hasNextPage: page < Math.ceil(total / limit),
          hasPrevPage: page > 1
        }
      }
    });
  } catch (error) {
    console.error('Get user items error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to get user items',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

module.exports = {
  getAllItems,
  getItemById,
  createItem,
  updateItem,
  deleteItem,
  getItemsByCategory,
  searchItems,
  getUserItems
};
