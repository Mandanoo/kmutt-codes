# Online Shopping Product File Manager

## Problem Description

Create an online shopping product manager that stores product records in a binary data file. Each product should be written and read using fixed-size records so the program can jump directly to a specific record position.

This project practices:

- Object-oriented product modeling
- `RandomAccessFile`
- Fixed-length record storage
- Searching records by name or price range
- Basic stock operations

---

## Product Record Format

Each product record uses 136 bytes:

| Field | Type / Size | Description |
| --- | --- | --- |
| `id` | `int` / 4 bytes | Product ID |
| `name` | 20 bytes | Product name padded/truncated to fixed length |
| `supplier` | 100 bytes | Supplier text padded/truncated to fixed length |
| `price` | `double` / 8 bytes | Product price |
| `stock` | `int` / 4 bytes | Quantity in stock |

---

## Files

| File | Purpose |
| --- | --- |
| `OnlineShopping.java` | Earlier product-storage version. Adds sample products, reads a product, reads by record number, and searches by name. |
| `OnlineShop.java` | Updated version with an inner `Product` class and price-range search using `searchByRangeOfPrice(min, max)`. |
| `product.data` | Binary product data file used by both Java programs. |

---

## Main Operations

| Method | Description |
| --- | --- |
| `addProduct()` | Appends a product record to `product.data`. |
| `readProduct()` | Reads the first product record from the file. |
| `readProduct(int recordNumber)` | Jumps to a specific record using `136 * (recordNumber - 1)` and reads it. |
| `searchByName(String pname)` | Searches product records by product name. |
| `searchByRangeOfPrice(double min, double max)` | Returns all products whose prices are within the given range. |
| `addStock(int amount)` | Increases the product stock value in memory. |
| `sell(int amount)` | Decreases the product stock value in memory. |

---

## Example Program Flow

1. Create products such as `Computer`, `Microphone`, `Water`, and `Pen`.
2. Store them in `product.data`.
3. Read a product from the file.
4. Search for records by product name or price range.
5. Print matching product records.

---

## Notes

- Run the program from this folder so it can find `product.data`.
- The code is preserved as coursework/practice code.
- `OnlineShop.java` appears to be the more complete version because it includes price-range search and safer try-with-resources usage.
