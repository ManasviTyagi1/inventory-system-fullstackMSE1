const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    productName: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true,
      minlength: [2, 'Product name must be at least 2 characters']
    },
    productCode: {
      type: String,
      required: [true, 'Product code is required'],
      unique: true,
      trim: true,
      uppercase: true
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: {
        values: ['Electronics', 'Clothing', 'Food', 'Furniture', 'Sports', 'Books', 'Toys', 'Other'],
        message: '{VALUE} is not a valid category'
      }
    },
    supplierName: {
      type: String,
      required: [true, 'Supplier name is required'],
      trim: true
    },
    quantityInStock: {
      type: Number,
      required: [true, 'Quantity in stock is required'],
      min: [0, 'Quantity in stock cannot be negative']
    },
    reorderLevel: {
      type: Number,
      required: [true, 'Reorder level is required'],
      min: [1, 'Reorder level must be greater than 0']
    },
    unitPrice: {
      type: Number,
      required: [true, 'Unit price is required'],
      min: [0.01, 'Unit price must be a positive value']
    },
    manufactureDate: {
      type: Date,
      required: [true, 'Manufacture date is required']
    },
    productType: {
      type: String,
      required: [true, 'Product type is required'],
      enum: {
        values: ['Perishable', 'Non-Perishable'],
        message: '{VALUE} is not valid. Use Perishable or Non-Perishable'
      }
    },
    status: {
      type: String,
      enum: ['Available', 'Out of Stock'],
      default: 'Available'
    }
  },
  {
    timestamps: true
  }
);

// Auto-set status based on quantity before every save
productSchema.pre('save', function (next) {
  this.status = this.quantityInStock === 0 ? 'Out of Stock' : 'Available';
  next();
});

// Also handle findOneAndUpdate (used by findByIdAndUpdate)
productSchema.pre('findOneAndUpdate', function (next) {
  const update = this.getUpdate();
  if (update.quantityInStock !== undefined) {
    update.status = update.quantityInStock === 0 ? 'Out of Stock' : 'Available';
  }
  next();
});

module.exports = mongoose.model('Product', productSchema);
